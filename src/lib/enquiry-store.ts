import { appendFile, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

/**
 * A deliberately small record store for validated form submissions.
 *
 * It keeps enquiries that the site already validates from disappearing into
 * nothing, using the local filesystem so no account or vendor decision is
 * needed. It is a stopgap, not a production database:
 *
 * - Writes go to `ENQUIRY_DATA_DIR` (default `.data/`), which is gitignored.
 * - Records contain personal data. They stay on the host that received them.
 * - Read-only or ephemeral filesystems (serverless, most container deploys)
 *   cannot keep them; `appendRecord` then reports failure. The route must not
 *   read that as success on its own: it also needs the notification email and,
 *   failing both, asks the visitor to call the practice.
 * - Set `ENQUIRY_RETENTION_DAYS` to delete records older than that many days on
 *   the next write. Unset means nothing is deleted, so the practice must choose
 *   a period it can defend rather than inherit one from this file.
 * - A real database and a transactional email provider replace this module;
 *   nothing else in the app needs to change.
 */

export type RecordKind = "enquiry" | "appointment";

export type StoredRecord = {
  kind: RecordKind;
  reference: string;
  receivedAt: string;
  fields: Record<string, unknown>;
};

const FILE_NAME = "requests.jsonl";
const RETENTION_ENV = "ENQUIRY_RETENTION_DAYS";

function dataDir(): string {
  return process.env.ENQUIRY_DATA_DIR || ".data";
}

function filePath(): string {
  return path.join(process.cwd(), dataDir(), FILE_NAME);
}

function retentionDays(): number {
  const parsed = Number.parseInt(process.env[RETENTION_ENV] ?? "", 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

/**
 * Rewrites the file without expired records. Best effort: a failure here must
 * never stop a new request from being kept, so it is logged and ignored.
 */
async function pruneExpired(file: string): Promise<void> {
  const days = retentionDays();
  if (!days) return;

  const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;

  try {
    const contents = await readFile(file, "utf8");
    const kept: string[] = [];
    let removed = 0;

    for (const line of contents.split("\n")) {
      if (!line.trim()) continue;

      let expired = true;
      try {
        const parsed = JSON.parse(line) as StoredRecord;
        const received = Date.parse(parsed.receivedAt);
        expired = !Number.isFinite(received) || received < cutoff;
      } catch {
        // An unreadable line cannot be checked, so it is treated as expired.
      }

      if (expired) removed += 1;
      else kept.push(line);
    }

    if (removed > 0) {
      await writeFile(file, kept.length ? `${kept.join("\n")}\n` : "", "utf8");
      console.info(`[enquiry-store] removed ${removed} record(s) older than ${days} days`);
    }
  } catch (error) {
    if ((error as NodeJS.ErrnoException)?.code !== "ENOENT") {
      console.error("[enquiry-store] could not apply the retention window", error);
    }
  }
}

export async function appendRecord(
  kind: RecordKind,
  reference: string,
  fields: Record<string, unknown>
): Promise<boolean> {
  const record: StoredRecord = {
    kind,
    reference,
    receivedAt: new Date().toISOString(),
    fields
  };

  try {
    await mkdir(path.join(process.cwd(), dataDir()), { recursive: true });
    await pruneExpired(filePath());
    await appendFile(filePath(), `${JSON.stringify(record)}\n`, "utf8");
    return true;
  } catch (error) {
    console.error("[enquiry-store] could not persist request", error);
    return false;
  }
}

export async function readRecords(limit = 40): Promise<StoredRecord[]> {
  try {
    const contents = await readFile(filePath(), "utf8");
    const records: StoredRecord[] = [];

    for (const line of contents.split("\n")) {
      if (!line.trim()) continue;
      try {
        const parsed = JSON.parse(line) as StoredRecord;
        if (parsed && typeof parsed.reference === "string") records.push(parsed);
      } catch {
        // A truncated final line must not hide the records before it.
      }
    }

    return records.slice(-limit).reverse();
  } catch {
    return [];
  }
}

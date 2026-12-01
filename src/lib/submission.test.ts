import { describe, expect, it } from "vitest";
import { recallSubmission, rememberSubmission } from "@/lib/idempotency";
import { renderAcknowledgement } from "@/lib/notify";

describe("renderAcknowledgement", () => {
  const fields = {
    fullName: "Ama Mensah",
    email: "ama@example.com",
    message: "I have been feeling low since March and would like to talk."
  };

  it("greets the sender and repeats the reference", () => {
    const text = renderAcknowledgement("enquiry", "EN-ABC123", fields);
    expect(text).toContain("Hello Ama,");
    expect(text).toContain("EN-ABC123");
  });

  it("does not echo what the person wrote back to them", () => {
    const text = renderAcknowledgement("enquiry", "EN-ABC123", fields);
    expect(text).not.toContain("feeling low");
  });

  it("says a request is not a confirmed appointment", () => {
    expect(renderAcknowledgement("appointment", "EQ-ABC123", fields)).toContain(
      "A request does not confirm an appointment"
    );
  });

  it("works when the sender gave no name", () => {
    const text = renderAcknowledgement("enquiry", "EN-ABC123", { email: "a@example.com" });
    expect(text.startsWith("Hello,")).toBe(true);
  });
});

describe("duplicate guard", () => {
  it("returns the first response when the same key arrives twice", () => {
    const key = `test-${Math.random()}`;
    rememberSubmission(key, 201, { ok: true, reference: "EN-1" });
    expect(recallSubmission(key)).toEqual({ status: 201, body: { ok: true, reference: "EN-1" } });
  });

  it("ignores a missing or unseen key", () => {
    expect(recallSubmission("")).toBeNull();
    expect(recallSubmission(`unseen-${Math.random()}`)).toBeNull();
  });
});

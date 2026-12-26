import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { ConversationButton } from "@/components/ConversationButton";
import { SectionTitle } from "@/components/SectionTitle";
import { StoriesGrid } from "@/components/NewsStories";
import { localeAlternates } from "@/lib/localeMetadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: "News and stories",
    description:
      "News, stories and moments from Equilinks Counselling and Psychological Services in Accra.",
    alternates: localeAlternates("/news-and-stories", locale)
  };
}

export default function NewsAndStoriesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "News and stories" }]} />

      <section className="page-hero page-hero--art">
        <div className="page-hero-art" aria-hidden="true">
          <Image
            src="/images/news-story-3.jpg"
            alt=""
            fill
            sizes="100vw"
            priority
          />
        </div>
        <span className="eyebrow">From the practice</span>
        <h1>
          News and <em>stories.</em>
        </h1>
        <p>
          Moments from our spaces, our work and the people and organisations we support.
          New pieces are added as the practice grows.
        </p>
      </section>

      <section className="news-stories section-pad">
        <SectionTitle
          eyebrow="Stories"
          title={<>A look at <em>Equilinks.</em></>}
          text="Images and short notes from the practice. Nothing here replaces individual assessment or care."
        />
        <StoriesGrid />
      </section>

      <CtaBand
        eyebrow="Whenever you feel ready"
        title={<>You do not have to figure <em>everything out</em> alone.</>}
        text="Start with a conversation. We can help you understand the options available, without any obligation to book."
      >
        <ConversationButton ariaLabel="Start a conversation about an appointment" />
        <Link href="/book" className="button button-ghost">
          How requests work <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </CtaBand>
    </>
  );
}

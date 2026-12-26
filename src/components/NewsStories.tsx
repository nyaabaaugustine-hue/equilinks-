import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";

export type Story = {
  id: string;
  image: string;
  title: string;
  text: string;
};

export const stories: Story[] = [
  {
    id: "calm-space",
    image: "/images/news-story-1.jpg",
    title: "A calm space for conversation",
    text: "Inside the practice rooms where clients meet the team in confidence."
  },
  {
    id: "working-lives",
    image: "/images/news-story-2.jpg",
    title: "Support for working lives",
    text: "Workplace wellbeing programmes delivered in partnership with organisations."
  },
  {
    id: "community-moments",
    image: "/images/news-story-3.jpg",
    title: "Community moments",
    text: "Images from events and everyday life around the practice."
  },
  {
    id: "care-shaped",
    image: "/images/news-story-4.jpg",
    title: "Care shaped around people",
    text: "A closer look at how support is planned with each person in mind."
  },
  {
    id: "practice-pictures",
    image: "/images/news-story-5.jpg",
    title: "Practice in pictures",
    text: "Snapshots from the Equilinks environment and team."
  },
  {
    id: "community-moments-2",
    image: "/images/news-story-6.jpg",
    title: "Moments from the practice",
    text: "Everyday scenes from around the Equilinks environment."
  },
  {
    id: "community-moments-3",
    image: "/images/news-story-7.jpg",
    title: "A welcoming space",
    text: "The practice environment where conversations take place."
  }
];

export function StoriesGrid() {
  const loop = [...stories, ...stories];

  return (
    <div className="news-marquee" aria-label="News and stories">
      <div className="news-marquee-track">
        {loop.map((story, index) => {
          const isDuplicate = index >= stories.length;
          return (
          <article
            key={`${story.id}-${index}`}
            className="news-card"
            aria-hidden={isDuplicate || undefined}
            tabIndex={isDuplicate ? -1 : undefined}
          >
            <div className="news-card-media">
              <Image
                src={story.image}
                alt={story.title}
                fill
                sizes="280px"
              />
            </div>
            <h3 className="news-card-title">{story.title}</h3>
            <p className="news-card-text">{story.text}</p>
            <Link href="/news-and-stories" className="news-card-link" tabIndex={isDuplicate ? -1 : undefined}>
              View story <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </article>
          );
        })}
      </div>
    </div>
  );
}

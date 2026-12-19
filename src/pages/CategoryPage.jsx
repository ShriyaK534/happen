import { useParams, Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import CategoryPortalHero from "../components/common/CategoryPortalHero";
import EventCard from "../components/events/EventCard";
import NotFound from "./NotFound";
import { EVENTS } from "../data/events";
import {
  CATEGORIES,
  getCategoryBySlug,
  getCategoryPreviewCards
} from "../data/categories";

export default function CategoryPage() {
  const { slug } = useParams();
  const category = getCategoryBySlug(slug);

  if (!category) return <NotFound />;

  const events = EVENTS.filter((ev) => ev.category === category.label);
  const previewCards = getCategoryPreviewCards(category.slug);

  return (
    <div className="cat-page">
      {/* Scroll-scrubbed portal entry — full-viewport takeover */}
      <CategoryPortalHero
        videoSrc={category.videoSrc}
        videoFallbackSrc={category.videoFallbackSrc}
        eyebrow={category.eyebrow}
        title={category.title}
        accentWord={category.accentWord}
        primaryCta={category.primaryCta}
        secondaryCta={category.secondaryCta}
        previewCards={previewCards}
      />

      {/* Full category page below the runway */}
      <section className="section cat-listing">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="section-label">✦ {category.label} Collection</span>
              <h2 className="section-title">
                {events.length} {events.length === 1 ? "event" : "events"} in {category.label}
              </h2>
              <p className="cat-listing-blurb">{category.blurb}</p>
            </div>
            <Link to="/events" className="btn-outline">
              View All Events <ArrowRight size={15} />
            </Link>
          </div>

          <div className="events-grid">
            {events.map((ev) => (
              <EventCard key={ev.id} event={ev} />
            ))}
          </div>

          <div className="cat-switch">
            <span className="section-label">✦ Jump to another category</span>
            <div className="cat-switch-row">
              {CATEGORIES.filter((c) => c.slug !== category.slug).map((c) => (
                <Link key={c.slug} to={`/category/${c.slug}`} className="chip">
                  {c.label}
                </Link>
              ))}
              <Link to="/events" className="chip">
                All Events
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

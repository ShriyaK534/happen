import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

/**
 * CategoryPortalHero — reusable scroll-scrubbed portal entry for event categories.
 *
 * Reuses the exact PortalDoorHero technique:
 *  - video never auto-plays, paused + locked to frame 0 until the user scrolls
 *  - requestAnimationFrame-debounced scrub; only writes video.currentTime when
 *    |currentTime - target| > 0.03
 *  - 600vh runway, sticky 100vh stage; video finishes at 75% scroll and holds
 *    the final frame; headline/actions/cards fade+scale in at 58% scroll
 *
 * Props: videoSrc, eyebrow, title, accentWord, primaryCta, secondaryCta, previewCards
 */
export default function CategoryPortalHero({
  videoSrc,
  videoFallbackSrc,
  eyebrow,
  title,
  accentWord,
  primaryCta,
  secondaryCta,
  previewCards = []
}) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const fallbackTriedRef = useRef(false);
  const [showUI, setShowUI] = useState(false);
  const [showHint, setShowHint] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    // Always start the portal at frame 0 (guards category switches / back-nav).
    if (window.scrollY !== 0) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    video.pause();
    video.currentTime = 0;

    let targetTime = 0;
    let rafId = null;

    const syncVideoToScroll = () => {
      rafId = null;
      if (!video.duration || Number.isNaN(video.duration)) return;
      if (Math.abs(video.currentTime - targetTime) > 0.03) {
        video.currentTime = targetTime;
      }
    };

    const handleScroll = () => {
      const rect = container.getBoundingClientRect();
      const maxScroll = container.offsetHeight - window.innerHeight;
      if (maxScroll <= 0) return;

      const scrolled = Math.min(Math.max(-rect.top, 0), maxScroll);
      const progress = scrolled / maxScroll;

      // Video finishes at 75% of the runway, then holds the final frame.
      if (video.duration && !Number.isNaN(video.duration)) {
        const videoProgress = Math.min(progress / 0.75, 1);
        targetTime = videoProgress * video.duration;
      }

      // Reveal headline, actions & preview cards at 58% and keep them visible.
      setShowUI(progress >= 0.58);
      setShowHint(progress < 0.04);

      if (rafId === null) {
        rafId = requestAnimationFrame(syncVideoToScroll);
      }
    };

    const handleLoaded = () => {
      video.pause();
      handleScroll();
    };

    // Fallback to the raw source if the optimized -scrub file is missing.
    const handleError = () => {
      if (!videoFallbackSrc || fallbackTriedRef.current) return;
      fallbackTriedRef.current = true;
      video.src = videoFallbackSrc;
      video.load();
    };

    const handleResize = () => handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    video.addEventListener("loadedmetadata", handleLoaded);
    video.addEventListener("error", handleError);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      video.removeEventListener("loadedmetadata", handleLoaded);
      video.removeEventListener("error", handleError);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [videoSrc, videoFallbackSrc]);

  const skipIntro = () => {
    const container = containerRef.current;
    if (!container) return;
    const maxScroll = container.offsetHeight - window.innerHeight;
    const top = window.scrollY + container.getBoundingClientRect().top + maxScroll;
    window.scrollTo({ top, behavior: "smooth" });
  };

  // Split the title so the accent word renders in the highlight style.
  const renderTitle = () => {
    if (!accentWord || !title.includes(accentWord)) return title;
    const idx = title.indexOf(accentWord);
    return (
      <>
        {title.slice(0, idx)}
        <em>{accentWord}</em>
        {title.slice(idx + accentWord.length)}
      </>
    );
  };

  const renderCta = (cta, className) => {
    if (!cta || !cta.label) return null;
    if (cta.to && cta.to.startsWith("#")) {
      return (
        <a href={cta.to} className={className}>
          {cta.label}
        </a>
      );
    }
    return (
      <Link to={cta.to || "/events"} className={className}>
        {cta.label}
      </Link>
    );
  };

  return (
    <section ref={containerRef} className="cat-portal" aria-label={`${title} — scroll to enter`}>
      <div className="cat-portal-stage">
        <video
          ref={videoRef}
          className="cat-portal-video"
          src={videoSrc}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
        />

        <div className="cat-portal-scrim" />

        {showHint && (
          <div className="cat-portal-hint" aria-hidden="true">
            <span>Scroll to enter</span>
            <span className="cat-portal-hint-arrow">↓</span>
          </div>
        )}

        {!showUI && (
          <button type="button" className="cat-portal-skip" onClick={skipIntro}>
            Skip Intro →
          </button>
        )}

        <div className={`cat-portal-ui container ${showUI ? "is-visible" : ""}`}>
          <div className="cat-portal-left">
            <span className="cat-portal-eyebrow">{eyebrow}</span>
            <h1 className="cat-portal-title">{renderTitle()}</h1>
            <div className="cat-portal-actions">
              {renderCta(primaryCta, "btn-coral")}
              {renderCta(secondaryCta, "btn-glass")}
            </div>
          </div>

          {previewCards.length > 0 && (
            <div className="cat-portal-cards">
              {previewCards.map((card) => (
                <Link key={card.to} to={card.to} className="cat-portal-mini-card">
                  <img src={card.image} alt={card.label} />
                  <span>{card.label}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { EVENTS } from "../../data/events";

export default function PortalDoorHero() {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [showUI, setShowUI] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    // Keep video paused at frame 0 until user scrolls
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

      // Video finishes playing at 75% scroll and holds on the final frame
      if (video.duration && !Number.isNaN(video.duration)) {
        const videoProgress = Math.min(progress / 0.75, 1);
        targetTime = videoProgress * video.duration;
      }

      // Fade in headline & preview cards at 58% and keep them visible
      setShowUI(progress >= 0.58);

      if (rafId === null) {
        rafId = requestAnimationFrame(syncVideoToScroll);
      }
    };

    const handleLoaded = () => {
      video.pause();
      handleScroll();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    video.addEventListener("loadedmetadata", handleLoaded);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      video.removeEventListener("loadedmetadata", handleLoaded);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section ref={containerRef} className="portal-scroll-runway">
      <div className="portal-sticky-stage">
        <video
          ref={videoRef}
          className="portal-video"
          src="/videos/happen-intro-scrub.mp4"
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
        />

        <div className="portal-bg-overlay" />

        {!showUI && (
          <div className="portal-scroll-hint">
            <span>Scroll to enter</span>
            <span className="hint-arrow">↓</span>
          </div>
        )}

        <div className={`portal-ui container ${showUI ? "is-visible" : ""}`}>
          <div className="portal-left">
            <span className="portal-eyebrow">✦ Curated Moments</span>
            <h1 className="portal-title">
              Step into
              <br />
              <em>Happen</em>
            </h1>
            <div className="portal-actions">
              <Link to="/events" className="btn-coral">Explore Events</Link>
              <Link to="/plan-event" className="btn-outline portal-outline">
                Plan an Event
              </Link>
            </div>
          </div>

          <div className="portal-cards">
            {EVENTS.slice(0, 3).map((ev) => (
              <Link to={`/events/${ev.id}`} key={ev.id} className="portal-mini-card">
                <img src={ev.image} alt={ev.title} />
                <span>{ev.category}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
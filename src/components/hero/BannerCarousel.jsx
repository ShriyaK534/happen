import { useState, useEffect, useCallback, useRef } from "react";
import { ChevronLeft, ChevronRight, ImageOff } from "lucide-react";

/**
 * BannerCarousel — compact carousel for the hero's right strip
 * ("Get Your Dream Event"). Shows the three uploaded banners with
 * next/prev navigation, auto-rotation and dot indicators.
 *
 * Original files from public/images, used exactly as provided:
 *   CHIRSTMAS BANNER.png  1344×617
 *   SALE BANNER.png       1344×577
 *   WEEDING BANNER.png    1344×579
 *
 * Slides use `object-fit: contain` over a blurred copy of the same image,
 * so the slightly different heights never crop or distort the artwork.
 */
const BANNERS = [
  // `position` keeps each banner's headline readable when the wide hero frame
  // crops the artwork (object-fit: cover).
  { id: "christmas", src: "/images/CHIRSTMAS%20BANNER.png", alt: "Christmas Banner", position: "center 55%" },
  { id: "sale", src: "/images/SALE%20BANNER.png", alt: "Sale Banner", position: "center 78%" },
  { id: "wedding", src: "/images/WEEDING%20BANNER.png", alt: "Wedding Banner", position: "center 48%" }
];

const AUTO_DELAY = 5000;

export default function BannerCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState(() => new Set());
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStartX = useRef(null);

  const count = BANNERS.length;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const goTo = useCallback(
    (i) => setIndex(((i % count) + count) % count),
    [count]
  );

  // Auto-rotate — paused on hover/focus, disabled for reduced motion
  useEffect(() => {
    if (paused || reducedMotion || failed.size >= count) return;
    const t = setTimeout(() => goTo(index + 1), AUTO_DELAY);
    return () => clearTimeout(t);
  }, [index, paused, reducedMotion, failed, count, goTo]);

  const markFailed = (id) => setFailed((prev) => new Set(prev).add(id));

  // Skip broken banners instead of showing an empty slide
  const step = (dir) => {
    for (let n = 1; n <= count; n++) {
      const i = (index + dir * n + count * n) % count;
      if (!failed.has(BANNERS[i].id)) return goTo(i);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
  };

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchStartX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 40) return;
    step(dx < 0 ? 1 : -1);
  };

  const everythingFailed = failed.size >= count;

  return (
    <div
      className="hero-banner"
      role="region"
      aria-roledescription="carousel"
      aria-label="HAPPEN offers"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="hero-banner-frame">
        {everythingFailed ? (
          <div className="hero-banner-fallback" role="status">
            <ImageOff size={22} aria-hidden="true" />
            <p>Banners are unavailable right now.</p>
          </div>
        ) : (
          BANNERS.map((b, i) => {
            const isActive = i === index;
            const isBroken = failed.has(b.id);
            if (isBroken && !isActive) return null;
            return (
              <div
                key={b.id}
                className={`hero-banner-slide${isActive ? " is-active" : ""}`}
                aria-hidden={!isActive}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}: ${b.alt}`}
              >
                {isActive && isBroken ? (
                  <div className="hero-banner-fallback" role="status">
                    <ImageOff size={22} aria-hidden="true" />
                    <p>This banner failed to load.</p>
                  </div>
                ) : (
                  <>
                    {/* Blurred fill keeps the frame full without cropping */}
                    <div
                      className="hero-banner-blur"
                      style={{ backgroundImage: `url("${b.src}")` }}
                      aria-hidden="true"
                    />
                    <img
                      src={b.src}
                      alt={b.alt}
                      loading={i === 0 ? "eager" : "lazy"}
                      decoding="async"
                      style={b.position ? { objectPosition: b.position } : undefined}
                      onError={() => markFailed(b.id)}
                    />
                  </>
                )}
              </div>
            );
          })
        )}

        {!everythingFailed && (
          <>
            <button
              type="button"
              className="hero-banner-arrow hero-banner-prev"
              onClick={() => step(-1)}
              aria-label="Previous banner"
            >
              <ChevronLeft size={17} />
            </button>
            <button
              type="button"
              className="hero-banner-arrow hero-banner-next"
              onClick={() => step(1)}
              aria-label="Next banner"
            >
              <ChevronRight size={17} />
            </button>
          </>
        )}
      </div>

      {!everythingFailed && (
        <div className="hero-banner-dots" role="tablist" aria-label="Choose banner">
          {BANNERS.map((b, i) => (
            <button
              key={b.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show ${b.alt}`}
              className={`hero-banner-dot${i === index ? " is-active" : ""}`}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

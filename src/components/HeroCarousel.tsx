"use client";
// The home page hero: paintings arranged around a turning cylinder.
// One painting faces the viewer and is sharp; the others sit around the
// curve, smaller and blurred. It turns to the next painting on its own,
// and visitors can also click, swipe or use the arrow buttons.

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import type { Artwork } from "@/content/artworks";

/** How long each painting stays at the front, in milliseconds. */
const INTERVAL = 4500;
/** Space between paintings around the cylinder. 1 = edges touching. */
const SPACING = 1.25;
/** How much smaller the paintings at the sides are than the one at the front. */
const SIDE_SCALE = 0.78;

export function HeroCarousel({ artworks }: { artworks: Artwork[] }) {
  const count = artworks.length;
  const angle = 360 / count;
  // Distance from the centre of the cylinder to each painting, as a multiple
  // of the painting's width. Worked out so the paintings go all the way round.
  const radius = SPACING / (2 * Math.tan(Math.PI / count));

  // `step` keeps counting up (or down) instead of wrapping back to 0,
  // so the cylinder always turns the short way, never spins backwards.
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const active = ((step % count) + count) % count;
  const current = artworks[active];
  const playing = !paused && !hovering && !focused && !reducedMotion && count > 1;

  // Move to the next painting after INTERVAL. Restarts after every change,
  // so a click or swipe gives the new painting its full time at the front.
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setStep((s) => s + 1), INTERVAL);
    return () => clearTimeout(timer);
  }, [step, playing]);

  /** Turn to painting `index` the short way round. */
  function goTo(index: number) {
    let delta = index - active;
    if (delta > count / 2) delta -= count;
    if (delta < -count / 2) delta += count;
    setStep((s) => s + delta);
  }

  if (!current) return null;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured paintings"
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
    >
      {/* The stage: perspective makes the ring look three-dimensional */}
      <div
        className="relative mx-auto touch-pan-y overflow-hidden [--card-w:clamp(150px,42vw,260px)] [perspective:1200px] md:[--card-w:280px] lg:[--card-w:320px]"
        style={{ height: "calc(var(--card-w) * 1.25 + 4rem)" }}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setHovering(false)}
        onPointerDown={(e) => e.pointerType !== "mouse" && setTouchStartX(e.clientX)}
        onPointerUp={(e) => {
          if (touchStartX === null) return;
          const dx = e.clientX - touchStartX;
          if (Math.abs(dx) > 40) setStep((s) => s + (dx < 0 ? 1 : -1));
          setTouchStartX(null);
        }}
      >
        {/* The ring: pushed back by the radius, then turned so the active painting faces front */}
        <div
          className="absolute left-1/2 top-8 transition-transform duration-[1100ms] ease-[cubic-bezier(.65,0,.35,1)] [transform-style:preserve-3d]"
          style={{
            width: "var(--card-w)",
            height: "calc(var(--card-w) * 1.25)",
            marginLeft: "calc(var(--card-w) / -2)",
            transform: `translateZ(calc(var(--card-w) * ${-radius})) rotateY(${-step * angle}deg)`,
          }}
        >
          {artworks.map((artwork, i) => {
            const distance = Math.min(Math.abs(i - active), count - Math.abs(i - active));
            const isActive = distance === 0;

            // Sharp at the front, blurrier and dimmer the further round the curve
            const blur = [0, 4, 8, 12][Math.min(distance, 3)];
            const opacity = [1, 0.6, 0.35, 0.18][Math.min(distance, 3)];
            const scale = isActive ? 1 : SIDE_SCALE;

            const painting = (
              <Image
                src={artwork.image}
                alt={isActive ? artwork.alt : ""}
                placeholder="blur"
                loading="eager"
                sizes="(min-width: 1024px) 320px, (min-width: 768px) 280px, 42vw"
                className="max-h-full w-auto max-w-full object-contain shadow-[0_24px_48px_rgba(0,0,0,0.45)]"
                draggable={false}
              />
            );

            return (
              <div
                key={artwork.slug}
                className="absolute inset-0 flex items-center justify-center transition-[filter,opacity,transform] duration-[1100ms] ease-[cubic-bezier(.65,0,.35,1)]"
                style={{
                  transform: `rotateY(${i * angle}deg) translateZ(calc(var(--card-w) * ${radius})) scale(${scale})`,
                  filter: `blur(${blur}px) brightness(${isActive ? 1 : 0.75})`,
                  opacity,
                  // Only the front painting and its two neighbours can be clicked.
                  // The ones further round (and behind) would otherwise catch clicks
                  // meant for the front painting.
                  pointerEvents: distance > 1 ? "none" : undefined,
                }}
                aria-hidden={!isActive}
              >
                {isActive ? (
                  <Link href={`/work/${artwork.slug}`} className="flex h-full w-full items-center justify-center">
                    {painting}
                  </Link>
                ) : (
                  <button
                    type="button"
                    tabIndex={-1}
                    onClick={() => goTo(i)}
                    className="flex h-full w-full cursor-pointer items-center justify-center"
                  >
                    {painting}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Description of the painting at the front. `key` replays the fade-in each time it changes. */}
      <div
        key={current.slug}
        aria-live={playing ? "off" : "polite"}
        className="mx-auto mt-2 max-w-xl px-4 text-center transition duration-700 starting:translate-y-2 starting:opacity-0"
      >
        <p className="font-serif text-3xl italic leading-tight sm:text-4xl">{current.title}</p>
        <p className="mt-2 text-xs uppercase tracking-[0.16em] text-chalk-muted sm:text-sm sm:tracking-[0.18em]">
          {current.medium}, {current.year}
          {current.dimensions && <> · <span className="whitespace-nowrap">{current.dimensions}</span></>}
          {current.status && <> · {current.status}</>}
        </p>
        {current.description?.[0] && (
          <p className="mx-auto mt-4 line-clamp-3 max-w-lg leading-relaxed text-chalk/85">{current.description[0]}</p>
        )}
        <Link
          href={`/work/${current.slug}`}
          className="mt-5 inline-block border-b border-accent-light pb-1 text-[13px] uppercase tracking-[0.18em] hover:text-accent-light"
        >
          View this piece
        </Link>
      </div>

      {/* Controls: previous, pause/play, next, and which painting this is */}
      <div className="mt-8 flex items-center justify-center gap-3 text-chalk-muted">
        <ControlButton label="Previous painting" onClick={() => setStep((s) => s - 1)}>
          <Arrow direction="left" />
        </ControlButton>
        {!reducedMotion && (
          <ControlButton label={paused ? "Play slideshow" : "Pause slideshow"} onClick={() => setPaused((p) => !p)}>
            {paused ? <PlayIcon /> : <PauseIcon />}
          </ControlButton>
        )}
        <ControlButton label="Next painting" onClick={() => setStep((s) => s + 1)}>
          <Arrow direction="right" />
        </ControlButton>
        <span className="ml-2 min-w-[4.5ch] text-sm tabular-nums" aria-hidden="true">
          {active + 1} / {count}
        </span>
      </div>
    </div>
  );
}

function ControlButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-charcoal-line transition-colors hover:text-chalk hover:ring-chalk"
    >
      {children}
    </button>
  );
}

function Arrow({ direction }: { direction: "left" | "right" }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      {direction === "left" ? <path d="M15 5l-7 7 7 7M8 12h13" /> : <path d="M9 5l7 7-7 7M16 12H3" />}
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="5" y="4" width="4" height="16" />
      <rect x="15" y="4" width="4" height="16" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7 4l13 8-13 8z" />
    </svg>
  );
}

/** True when the visitor has asked their device for less motion. Then the slideshow doesn't play by itself. */
function usePrefersReducedMotion() {
  const query = "(prefers-reduced-motion: reduce)";
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

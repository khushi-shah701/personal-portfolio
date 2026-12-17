import { useEffect } from "react";
import { useSeason } from "../context/SeasonContext";
import { useTheme } from "../context/ThemeContext";
import GardenScene from "./GardenScene";

const floatingShapes = [
  { id: "s1", type: "hexagon", className: "bg-shape bg-shape-1", layer: 1 },
  { id: "s2", type: "triangle", className: "bg-shape bg-shape-2", layer: 2 },
  { id: "s3", type: "diamond", className: "bg-shape bg-shape-3", layer: 1 },
  { id: "s4", type: "ring", className: "bg-shape bg-shape-4", layer: 3 },
  { id: "s5", type: "plus", className: "bg-shape bg-shape-5", layer: 2 },
  { id: "s6", type: "square", className: "bg-shape bg-shape-6", layer: 3 },
];

const butterflies = [
  { id: "b1", top: "18%", left: "10%", delay: "0s", duration: "19s", scale: 1 },
  { id: "b2", top: "36%", left: "72%", delay: "-5s", duration: "23s", scale: 0.85 },
  { id: "b3", top: "64%", left: "24%", delay: "-9s", duration: "21s", scale: 0.92 },
  { id: "b4", top: "52%", left: "82%", delay: "-13s", duration: "25s", scale: 0.78 },
];

const springPetals = Array.from({ length: 12 }, (_, i) => ({
  id: `p${i}`,
  left: `${6 + i * 8}%`,
  delay: `${(i * -1.4).toFixed(1)}s`,
  duration: `${10 + (i % 5) * 2}s`,
  size: `${10 + (i % 3) * 4}px`,
}));

const summerMotes = Array.from({ length: 14 }, (_, i) => ({
  id: `m${i}`,
  left: `${5 + i * 6.8}%`,
  top: `${16 + ((i * 19) % 68)}%`,
  delay: `${(i * -0.9).toFixed(1)}s`,
  duration: `${6 + (i % 4) * 2}s`,
}));

const autumnLeaves = Array.from({ length: 12 }, (_, i) => ({
  id: `l${i}`,
  left: `${4 + i * 8.2}%`,
  delay: `${(i * -1.6).toFixed(1)}s`,
  duration: `${11 + (i % 4) * 2.5}s`,
  size: `${18 + (i % 3) * 6}px`,
}));

const snowflakes = Array.from({ length: 16 }, (_, i) => ({
  id: `f${i}`,
  left: `${3 + i * 6.1}%`,
  delay: `${(i * -1.1).toFixed(1)}s`,
  duration: `${9 + (i % 5) * 2.2}s`,
  size: `${12 + (i % 3) * 6}px`,
}));

const windStreaks = [
  { id: "w1", top: "24%", delay: "0s", duration: "7s" },
  { id: "w2", top: "50%", delay: "-2.8s", duration: "8.5s" },
  { id: "w3", top: "74%", delay: "-5.1s", duration: "6.5s" },
];

const nightStars = [
  { id: "st1", top: "10%", left: "14%", delay: "0s" },
  { id: "st2", top: "16%", left: "34%", delay: "1.2s" },
  { id: "st3", top: "8%", left: "58%", delay: "0.5s" },
  { id: "st4", top: "18%", left: "78%", delay: "1.9s" },
  { id: "st5", top: "28%", left: "22%", delay: "0.8s" },
  { id: "st6", top: "26%", left: "66%", delay: "2.3s" },
  { id: "st7", top: "12%", left: "89%", delay: "1.4s" },
];

function ShapeGraphic({ type }) {
  switch (type) {
    case "hexagon":
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <polygon
            points="32,4 56,18 56,46 32,60 8,46 8,18"
            fill="var(--bg-shape-fill)"
            stroke="var(--bg-shape-stroke)"
            strokeWidth="2"
          />
        </svg>
      );
    case "triangle":
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <polygon
            points="32,8 58,54 6,54"
            fill="var(--bg-shape-fill)"
            stroke="var(--bg-shape-accent)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "diamond":
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <rect
            x="16"
            y="16"
            width="32"
            height="32"
            rx="6"
            transform="rotate(45 32 32)"
            fill="var(--bg-shape-fill)"
            stroke="var(--bg-shape-stroke)"
            strokeWidth="2"
          />
        </svg>
      );
    case "ring":
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <circle
            cx="32"
            cy="32"
            r="22"
            stroke="var(--bg-shape-accent)"
            strokeWidth="2"
            strokeDasharray="8 6"
          />
          <circle cx="32" cy="32" r="7" fill="var(--bg-shape-fill)" />
        </svg>
      );
    case "plus":
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path
            d="M24 8v32M8 24h32"
            stroke="var(--bg-shape-accent)"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      );
    case "square":
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <rect
            x="12"
            y="12"
            width="40"
            height="40"
            rx="10"
            fill="var(--bg-shape-fill)"
            stroke="var(--bg-shape-stroke)"
            strokeWidth="2"
          />
        </svg>
      );
  }
}

function ButterflySvg() {
  return (
    <svg viewBox="0 0 64 48" fill="none" aria-hidden="true">
      <g className="butterfly-wing-left">
        <path
          d="M31 24C23 8 6 7 5 18c-1 8 9 13 17 11-6 4-8 12-1 14 6 2 10-7 10-19Z"
          fill="var(--season-primary)"
          stroke="var(--season-secondary)"
          strokeWidth="1.5"
        />
      </g>
      <g className="butterfly-wing-right">
        <path
          d="M33 24C41 8 58 7 59 18c1 8-9 13-17 11 6 4 8 12 1 14-6 2-10-7-10-19Z"
          fill="var(--season-primary)"
          stroke="var(--season-secondary)"
          strokeWidth="1.5"
        />
      </g>
      <line
        x1="32"
        y1="14"
        x2="32"
        y2="36"
        stroke="var(--season-secondary)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LeafSvg() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M16 3 13 9 7 8l3 6-5 3 7 3-1 5 5-2 5 2-1-5 7-3-5-3 3-6-6 1-3-6Z"
        fill="var(--season-primary)"
        stroke="var(--season-secondary)"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M16 14v15"
        stroke="var(--season-secondary)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SnowflakeSvg() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M16 3v26M4.7 9.5l22.6 13M27.3 9.5 4.7 22.5"
        stroke="var(--season-primary)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="m13 6 3 2.5L19 6M13 26l3-2.5 3 2.5M6.5 13.5l3.2-.8-.8-3.2M25.5 18.5l-3.2.8.8 3.2"
        stroke="var(--season-secondary)"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function AnimatedBackground() {
  const { season } = useSeason();
  const { theme } = useTheme();
  const isNight = theme === "dark";

  useEffect(() => {
    let rafId = 0;

    const updateScrollVars = () => {
      rafId = 0;
      const scrollY = window.scrollY || 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

      document.documentElement.style.setProperty("--scroll-y", `${scrollY}px`);
      document.documentElement.style.setProperty(
        "--scroll-progress",
        progress.toFixed(4)
      );
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollVars);
      }
    };

    updateScrollVars();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const renderLayerShapes = (layerNumber) =>
    floatingShapes
      .filter((shape) => shape.layer === layerNumber)
      .map((shape) => (
        <div className={shape.className} key={shape.id}>
          <ShapeGraphic type={shape.type} />
        </div>
      ));

  return (
    <div className="animated-bg" aria-hidden="true">
      <div className="season-sky-wash" />
      <div className="bg-grid" />

      {/* Day Sun or Night Moon + Stars */}
      <div className="celestial-wrap">
        {isNight ? (
          <>
            <div className="celestial-moon" />
            {nightStars.map((star) => (
              <span
                key={star.id}
                className="night-star"
                style={{
                  top: star.top,
                  left: star.left,
                  animationDelay: star.delay,
                }}
              />
            ))}
          </>
        ) : (
          <div className={`celestial-sun${season === "summer" ? " is-summer" : ""}`} />
        )}
      </div>

      {/* Scroll-parallax ambient orbs & geometric shapes */}
      <div className="bg-parallax-layer bg-parallax-layer-1">
        <div className="bg-orb bg-orb-1" />
        {renderLayerShapes(1)}
      </div>
      <div className="bg-parallax-layer bg-parallax-layer-2">
        <div className="bg-orb bg-orb-2" />
        {renderLayerShapes(2)}
      </div>
      <div className="bg-parallax-layer bg-parallax-layer-3">
        <div className="bg-orb bg-orb-3" />
        {renderLayerShapes(3)}
      </div>
      <div className="bg-ring" />

      {/* Seasonal animated layer */}
      <div className="season-particles">
        {season === "spring" && (
          <>
            {butterflies.map((b) => (
              <div
                key={b.id}
                className="season-butterfly"
                style={{
                  top: b.top,
                  left: b.left,
                  animationDelay: b.delay,
                  animationDuration: b.duration,
                  scale: String(b.scale),
                }}
              >
                <ButterflySvg />
              </div>
            ))}
            {springPetals.map((p) => (
              <span
                key={p.id}
                className="season-petal"
                style={{
                  left: p.left,
                  width: p.size,
                  height: p.size,
                  animationDelay: p.delay,
                  animationDuration: p.duration,
                }}
              />
            ))}
          </>
        )}

        {season === "summer" && (
          <>
            {summerMotes.map((m) => (
              <span
                key={m.id}
                className="season-mote"
                style={{
                  left: m.left,
                  top: m.top,
                  animationDelay: m.delay,
                  animationDuration: m.duration,
                }}
              />
            ))}
            {windStreaks.map((w) => (
              <div
                key={w.id}
                className="season-wind"
                style={{
                  top: w.top,
                  animationDelay: w.delay,
                  animationDuration: w.duration,
                }}
              />
            ))}
          </>
        )}

        {season === "autumn" && (
          <>
            {autumnLeaves.map((leaf) => (
              <div
                key={leaf.id}
                className="season-leaf"
                style={{
                  left: leaf.left,
                  width: leaf.size,
                  height: leaf.size,
                  animationDelay: leaf.delay,
                  animationDuration: leaf.duration,
                }}
              >
                <LeafSvg />
              </div>
            ))}
            {windStreaks.map((w) => (
              <div
                key={w.id}
                className="season-wind"
                style={{
                  top: w.top,
                  animationDelay: w.delay,
                  animationDuration: w.duration,
                }}
              />
            ))}
          </>
        )}

        {season === "winter" && (
          <>
            {snowflakes.map((flake) => (
              <div
                key={flake.id}
                className="season-snowflake"
                style={{
                  left: flake.left,
                  width: flake.size,
                  height: flake.size,
                  animationDelay: flake.delay,
                  animationDuration: flake.duration,
                }}
              >
                <SnowflakeSvg />
              </div>
            ))}
            {windStreaks.map((w) => (
              <div
                key={w.id}
                className="season-wind"
                style={{
                  top: w.top,
                  animationDelay: w.delay,
                  animationDuration: w.duration,
                }}
              />
            ))}
          </>
        )}
      </div>

      <GardenScene season={season} isNight={isNight} />
    </div>
  );
}

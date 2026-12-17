import { useSeason } from "../context/SeasonContext";

function SeasonIcon({ season }) {
  switch (season) {
    case "spring":
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
          <path
            d="M12 12c-1.8-4.5-6-6-7.5-3.5S6.5 14 12 12Zm0 0c1.8-4.5 6-6 7.5-3.5S17.5 14 12 12Zm0 0c-1.5 3.5-5 5.5-6.5 3.5S8 11.5 12 12Zm0 0c1.5 3.5 5 5.5 6.5 3.5S16 11.5 12 12Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <line x1="12" y1="8" x2="12" y2="17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "summer":
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M12 3v2M12 19v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M3 12h2M19 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case "autumn":
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
          <path
            d="M12 3 9.8 7.5 5.5 6.8l2.2 4.2L4 13.5l5 1.8-.8 3.2L12 17l3.8 1.5-.8-3.2 5-1.8-3.7-2.5 2.2-4.2-4.3.7L12 3Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M12 17v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "winter":
    default:
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
          <path
            d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="m9.5 5 2.5 2 2.5-2M9.5 19l2.5-2 2.5 2"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

const SEASON_LABELS = {
  spring: "Spring",
  summer: "Summer",
  autumn: "Autumn",
  winter: "Winter",
};

export default function SeasonSelector() {
  const { season, setSeason, seasons } = useSeason();

  return (
    <div className="season-selector" role="group" aria-label="Select season background">
      {seasons.map((item) => {
        const active = season === item;
        const label = SEASON_LABELS[item];
        return (
          <button
            key={item}
            type="button"
            className={`season-btn${active ? " is-active" : ""}`}
            onClick={() => setSeason(item)}
            aria-pressed={active}
            aria-label={`${label} season`}
            title={`${label} season`}
          >
            <SeasonIcon season={item} />
          </button>
        );
      })}
    </div>
  );
}

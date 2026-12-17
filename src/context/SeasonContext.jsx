import { createContext, useContext, useEffect, useState } from "react";

const SEASON_STORAGE_KEY = "portfolio-season";
export const SEASONS = ["spring", "summer", "autumn", "winter"];

const SeasonContext = createContext(null);

function getSeasonFromMonth(monthIndex) {
  // 0=Jan..11=Dec
  if (monthIndex >= 2 && monthIndex <= 4) return "spring";
  if (monthIndex >= 5 && monthIndex <= 7) return "summer";
  if (monthIndex >= 8 && monthIndex <= 10) return "autumn";
  return "winter";
}

function getInitialSeason() {
  if (typeof window === "undefined") {
    return getSeasonFromMonth(new Date().getMonth());
  }

  const saved = window.localStorage.getItem(SEASON_STORAGE_KEY);
  if (SEASONS.includes(saved)) {
    return saved;
  }

  return getSeasonFromMonth(new Date().getMonth());
}

export function SeasonProvider({ children }) {
  const [season, setSeason] = useState(getInitialSeason);

  useEffect(() => {
    document.documentElement.setAttribute("data-season", season);
    window.localStorage.setItem(SEASON_STORAGE_KEY, season);
  }, [season]);

  return (
    <SeasonContext.Provider value={{ season, setSeason, seasons: SEASONS }}>
      {children}
    </SeasonContext.Provider>
  );
}

export function useSeason() {
  const ctx = useContext(SeasonContext);
  if (!ctx) {
    throw new Error("useSeason must be used within a SeasonProvider");
  }
  return ctx;
}

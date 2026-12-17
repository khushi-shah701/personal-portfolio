import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext(null);

function getIstHour() {
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      hour12: false,
    }).formatToParts(new Date());
    const hourPart = parts.find((p) => p.type === "hour");
    const hour = Number(hourPart?.value);
    if (!Number.isNaN(hour)) {
      return hour % 24;
    }
  } catch {
    // Fallback to manual UTC+5:30 calculation
  }

  const now = new Date();
  const utcMinutes = now.getUTCHours() * 60 + now.getUTCMinutes();
  return Math.floor(((utcMinutes + 330) % 1440) / 60);
}

function getIstTheme() {
  const istHour = getIstHour();
  // Day (light): 6:00 AM to 6:59 PM IST | Night (dark): 7:00 PM to 5:59 AM IST
  return istHour >= 6 && istHour < 19 ? "light" : "dark";
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getIstTheme);

  useEffect(() => {
    window.localStorage.removeItem("portfolio-theme");
    const syncThemeWithIst = () => {
      const nextTheme = getIstTheme();
      setTheme((prev) => (prev === nextTheme ? prev : nextTheme));
    };

    syncThemeWithIst();
    const timer = window.setInterval(syncThemeWithIst, 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
}

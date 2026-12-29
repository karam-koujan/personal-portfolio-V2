"use client";

import React from "react";

const THEME_STORAGE_KEY = "color-theme";
type Theme = "light" | "dark";

const themeListeners = new Set<() => void>();

const getSystemTheme = (): Theme => {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return "light";
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

const getStoredTheme = (): Theme | null => {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const storedPrefs = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (storedPrefs === "dark" || storedPrefs === "light") {
      return storedPrefs;
    }
  } catch {
    return null;
  }

  return null;
};

const getThemeSnapshot = (): Theme => getStoredTheme() ?? getSystemTheme();

const notifyThemeListeners = () => {
  themeListeners.forEach((listener) => listener());
};

const subscribeToTheme = (onStoreChange: () => void) => {
  themeListeners.add(onStoreChange);

  if (typeof window === "undefined") {
    return () => {
      themeListeners.delete(onStoreChange);
    };
  }

  const mediaQuery =
    typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-color-scheme: dark)")
      : null;

  if (mediaQuery) {
    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", onStoreChange);
    } else if (typeof mediaQuery.addListener === "function") {
      mediaQuery.addListener(onStoreChange);
    }
  }

  window.addEventListener("storage", onStoreChange);

  return () => {
    themeListeners.delete(onStoreChange);

    if (mediaQuery) {
      if (typeof mediaQuery.removeEventListener === "function") {
        mediaQuery.removeEventListener("change", onStoreChange);
      } else if (typeof mediaQuery.removeListener === "function") {
        mediaQuery.removeListener(onStoreChange);
      }
    }

    window.removeEventListener("storage", onStoreChange);
  };
};

interface ThemeContextI {
  theme: string;
  setTheme: React.Dispatch<React.SetStateAction<string>>;
}
interface ThemeProviderI {
  initialTheme?: string;
  children: React.ReactNode;
}

export const ThemeContext: React.Context<ThemeContextI> =
  React.createContext<ThemeContextI>({ theme: "light", setTheme: () => {} });

export const ThemeProvider = ({ initialTheme, children }: ThemeProviderI) => {
  const getServerTheme = React.useCallback(
    (): Theme => (initialTheme === "dark" ? "dark" : "light"),
    [initialTheme]
  );
  const theme = React.useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerTheme
  );

  const setTheme = React.useCallback<
    React.Dispatch<React.SetStateAction<string>>
  >(
    (value) => {
      const nextTheme = typeof value === "function" ? value(theme) : value;
      const resolvedTheme: Theme = nextTheme === "dark" ? "dark" : "light";

      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, resolvedTheme);
      } catch {
        // Ignore storage errors (for example, private browsing restrictions).
      }

      notifyThemeListeners();
    },
    [theme]
  );

  React.useEffect(() => {
    const root = window.document.documentElement;
    const isDark = theme === "dark";

    root.classList.remove(isDark ? "light" : "dark");
    root.classList.add(theme);

    if (theme === getThemeSnapshot()) {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, theme);
      } catch {
        // Ignore storage errors (for example, private browsing restrictions).
      }
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useThemeContext = () => {
  const { theme, setTheme } = React.useContext(ThemeContext);
  return { theme, setTheme };
};

"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type Theme = "light" | "dark";

interface ThemeStore {
  theme: Theme;
  toggleTheme: () => void; // light → dark | dark → light
}

export const useThemeStore = create(
  persist<ThemeStore>(
    (set, get) => ({
      // SSR の都合で最初は必ず "light"
      theme: "light",

      toggleTheme: () => {
        const newTheme: Theme = get().theme === "light" ? "dark" : "light";

        if (typeof document !== "undefined") {
          document.documentElement.classList.toggle(
            "dark",
            newTheme === "dark"
          );
        }

        set({ theme: newTheme });
      },
    }),
    {
      name: "theme",
      onRehydrateStorage: () => (state) => {
        if (!state) return;

        // localStorage のテーマを HTML に反映
        if (state.theme === "dark") {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
      },
    }
  )
);

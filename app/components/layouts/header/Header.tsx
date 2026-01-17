"use client";

import { ThemeToggleButton } from "../../ui/button/ThemeToggleButton";

export const Header = () => {
  return (
    <div className="
      sticky top-0 z-50
      border-b-3 border-global-line
      bg-(--bg)
    ">
      <header className="
        max-w-150 w-full mx-auto
        px-4 py-4 sm:px-0 sm:py-5
      ">
        <nav className="flex justify-between items-center">
          {/* ロゴ */}
          <a href="/">
            <h1 className="font-oi text-2xl sm:text-4xl text-outline-title">
              Newsletter
            </h1>
          </a>

          {/* ライト・ダーク切り替え */}
          <ThemeToggleButton />
        </nav>
      </header>
    </div>
  );
};

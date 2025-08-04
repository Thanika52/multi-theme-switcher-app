import React from "react";
import { useTheme } from "../context/ThemeContext";

import clsx from "clsx";
const ThemeDropdown: React.FC = () => {
  const { key, setThemeKey, current } = useTheme();
  return (
    <div>
      <label htmlFor="theme-select" className="sr-only">
        Select theme
      </label>
      <select
        id="theme-select"
        aria-label="Select theme"
        value={key}
        onChange={(e) => setThemeKey(e.target.value as any)}
        className={clsx(
          "rounded px-2 py-1 border focus:outline focus:outline-2 focus:outline-offset-2",
          current.layout === "sidebar"
            ? "bg-gray-800 text-white"
            : "bg-white text-gray-900"
        )}
      >
        <option value="theme1">Theme 1 - Light</option>
        <option value="theme2">Theme 2 - Dark</option>
        <option value="theme3">Theme 3 - Colorful</option>
      </select>
    </div>
  );
};
export default ThemeDropdown;

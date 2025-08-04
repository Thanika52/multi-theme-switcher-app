import React from "react";
import Header from "../Header";
import { useTheme } from "../../context/ThemeContext";
import clsx from "clsx";
const GridLayout: React.FC<React.PropsWithChildren<{}>> = ({ children }) => {
  const { current } = useTheme();
  return (
    <div
      className={clsx(
        current.background,
        current.text,
        "min-h-screen pt-16 transition-colors duration-300",
        current.font === "playful"
          ? "font-playful"
          : current.font === "serif"
          ? "font-serif"
          : "font-sans"
      )}
    >
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8 grid gap-6">{children}</main>
    </div>
  );
};
export default GridLayout;

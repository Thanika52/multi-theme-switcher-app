import React from "react";
import Header from "../Header";
import { useTheme } from "../../context/ThemeContext";
import { Link } from "react-router-dom";
import clsx from "clsx";
const SidebarLayout: React.FC<React.PropsWithChildren<{}>> = ({ children }) => {
  const { current } = useTheme();
  return (
    <div className="flex min-h-screen">
      <aside
        className={clsx(
          "w-64 hidden md:flex flex-col p-6 gap-6",
          current.background,
          current.text
        )}
      >
        <div className="text-2xl font-bold mb-4">Vibe Switcher</div>
        <nav className="flex flex-col gap-2">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </aside>
      <div className="flex-1 flex flex-col">
        <div className="md:hidden">
          <Header />
        </div>
        <main
          className={clsx(
            "flex-1 p-6 pt-16 md:pt-6",
            current.background,
            current.text,
            current.font === "playful"
              ? "font-playful"
              : current.font === "serif"
              ? "font-serif"
              : "font-sans"
          )}
        >
          {children}
        </main>
      </div>
    </div>
  );
};
export default SidebarLayout;

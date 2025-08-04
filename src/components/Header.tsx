import React, { useState } from "react";
import ThemeDropdown from "./ThemeDropdown";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import clsx from "clsx";
import { FiMenu, FiX } from "react-icons/fi";
const Header: React.FC = () => {
  const { current } = useTheme();
  const [open, setOpen] = useState(false);
  return (
    <header
      className={clsx(
        "fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-4 py-2 shadow-sm",
        current.background,
        current.text,
        "transition-colors duration-300"
      )}
    >
      <div className="flex items-center gap-4">
        <div className="font-bold text-lg">Vibe Switcher</div>
        <nav className="hidden md:flex gap-4" aria-label="Primary">
          <Link
            to="/"
            className="hover:underline focus:outline focus:outline-2 
focus:outline-offset-2"
          >
            Home
          </Link>
          <Link
            to="/about"
            className="hover:underline focus:outline 
focus:outline-2 focus:outline-offset-2"
          >
            About
          </Link>
          <Link
            to="/contact"
            className="hover:underline focus:outline 
focus:outline-2 focus:outline-offset-2"
          >
            Contact
          </Link>
        </nav>
      </div>
      <div className="flex items-center gap-2">
        <div className="hidden md:block">
          <ThemeDropdown />
        </div>
        <button
          aria-label={open ? "Close menu" : "Open menu"}
          className="md:hidden p-2 rounded focus:outline focus:outline-2 
4
focus:outline-offset-2"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </div>
      {open && (
        <div
          className={clsx(
            "absolute top-full left-0 right-0 bg-opacity-95 shadow-lg flex flex￾col gap-3 p-4 md:hidden",
            current.background,
            current.text
          )}
        >
          <nav aria-label="Mobile Primary">
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="block py-1 
hover:underline"
            >
              Home
            </Link>
            <Link
              to="/about"
              onClick={() => setOpen(false)}
              className="block 
py-1 hover:underline"
            >
              About
            </Link>
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="block 
py-1 hover:underline"
            >
              Contact
            </Link>
          </nav>
          <div className="pt-2">
            <ThemeDropdown />
          </div>
        </div>
      )}
    </header>
  );
};
export default Header;

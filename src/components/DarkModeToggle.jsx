import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

const TOGGLE_SIZES = {
  sm: {
    button: "w-10 h-5",
    thumb: "w-4 h-4 top-0.5 left-0.5",
    translate: "translate-x-5",
    icon: 10,
  },
  md: {
    button: "w-12 h-6",
    thumb: "w-5 h-5 top-0.5 left-0.5",
    translate: "translate-x-6",
    icon: 12,
  },
  lg: {
    button: "w-16 h-8",
    thumb: "w-7 h-7 top-0.5 left-0.5",
    translate: "translate-x-8",
    icon: 16,
  },
  xl: {
    button: "w-20 h-10",
    thumb: "w-9 h-9 top-0.5 left-0.5",
    translate: "translate-x-10",
    icon: 20,
  },
  "2xl": {
    button: "w-24 h-12",
    thumb: "w-11 h-11 top-0.5 left-0.5",
    translate: "translate-x-12",
    icon: 24,
  },
};

const DarkModeToggle = ({ size = "md" }) => {
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const current = TOGGLE_SIZES[size] || TOGGLE_SIZES.md;

  return (
    <button
      type="button"
      aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setDarkMode((prev) => !prev)}
      className={`cursor-pointer relative rounded-full transition-colors duration-300 ${
        current.button
      } ${darkMode ? "bg-foreground" : "bg-gray-300"}`}
    >
      <span
        className={`absolute rounded-full bg-white transition-transform duration-300 flex items-center justify-center ${
          current.thumb
        } ${darkMode ? current.translate : ""}`}
      >
        {darkMode ? (
          <Moon size={current.icon} className="text-black" />
        ) : (
          <Sun size={current.icon} className="text-blue-400" />
        )}
      </span>
    </button>
  );
};

export default DarkModeToggle;

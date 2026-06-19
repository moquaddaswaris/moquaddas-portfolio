import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

const DarkModeToggle = () => {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`cursor-pointer relative w-12 h-6 rounded-full transition-colors duration-300 ${
            darkMode ? "bg-foreground" : "bg-gray-300"
          }`}
        >
          <span
            className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform duration-300 flex items-center justify-center ${
              darkMode ? "translate-x-6" : ""
            }`}
          >
            {darkMode ? (
              <Moon size={12} className="text-black" />
            ) : (
              <Sun size={12} className="text-blue-400" />
            )}
          </span>
        </button>
  );
};

export default DarkModeToggle;
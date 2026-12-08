import { useState, useEffect } from "react";
import DarkModeToggle from "../components/DarkModeToggle";
import { NAV_LINKS, SITE_INFO } from "../data/navigation";
import { smoothScrollTo } from "../utils/scrollToSection";

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.1 }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      <nav
        aria-label="Primary navigation"
        className="flex items-center justify-between w-full px-8 sm:px-10 py-8 lg:px-12 lg:py-5 bg-background/75 backdrop-blur-md border-b border-espresso/15"
      >
        <div className="logo -my-4">
          <a
            href="#home"
            aria-label={`${SITE_INFO.brand} Home`}
            onClick={(e) => {
              e.preventDefault();
              smoothScrollTo("home");
            }}
          >
            <span className="h-full w-auto font-logo lg:text-3xl sm:text-6xl font-bold cursor-pointer transition-all duration-300 hover:text-blue-600 active:text-blue-600">
              {SITE_INFO.brand}
            </span>
          </a>
        </div>

        <ul className="lg:flex sm:hidden gap-7 font-sans font-semibold">
          {NAV_LINKS.map((link) => {
            const sectionId = link.href.replace("#", "");

            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    smoothScrollTo(sectionId);
                  }}
                  className="group relative transition-all duration-300 hover:text-primary active:text-primary active:scale-95"
                >
                  {link.label}
                  <span
                    className={`absolute left-0 -bottom-0.5 lg:h-0.5 bg-blue-600 transition-all duration-300 ${
                      activeSection === sectionId
                        ? "w-full"
                        : "w-0 group-hover:w-full group-active:w-full"
                    }`}
                  ></span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="mode sm:hidden lg:flex">
          <DarkModeToggle size="md" />
        </div>

        {/* Mobile Navigation */}
        <div className="mode sm:flex lg:hidden items-center">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              smoothScrollTo("contact");
            }}
            className="transition-all group relative duration-300 hover:text-primary active:text-primary active:scale-95"
          >
            <div className="border-foreground/40 rounded-full px-6 py-3 transition-all duration-300 active:scale-95 active:bg-foreground/10 text-4xl font-bold">
              Contact
            </div>
            <span
              className={`absolute left-0 -bottom-0.5 ml-6 h-1 bg-blue-600 transition-all duration-300 ${
                activeSection === "contact"
                  ? "w-[70%]"
                  : "w-0 group-hover:w-full group-active:w-[70%]"
              }`}
            ></span>
          </a>

          <a
            href="#skills"
            onClick={(e) => {
              e.preventDefault();
              smoothScrollTo("skills");
            }}
            className="group relative pr-7 transition-all duration-300 hover:text-primary active:text-primary active:scale-95"
          >
            <div className="border border-foreground/40 rounded-full px-6 py-3 transition-all duration-300 active:scale-95 active:bg-foreground/10 text-4xl font-bold">
              Stack
            </div>
          </a>

          <DarkModeToggle size="2xl" />
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

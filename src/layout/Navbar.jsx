import React, { useState, useEffect } from 'react'
import DarkModeToggle from '../components/DarkMode';

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#works", label: "Works" },
  { href: "#about", label: "About Me" },
  { href: "#contact", label: "Contact" },
];

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = document.querySelectorAll('section');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.1,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <header className='sticky top-0 sm:w-[106vw] lg:w-full bg-transparent z-50'>
      <nav className='flex items-center justify-between lg:px-12 lg:py-4 sm:py-8 sm:px-12 sm:text-[40px] lg:text-[18px] bg-white/10 backdrop-blur-md lg:border-foreground/20 sm:border-foreground/50 border w-full'>

        <div className="logo -my-4">
          <a href="#home">
            <span className="h-full w-auto font-logo lg:text-3xl sm:text-6xl font-bold cursor-pointer transition-all duration-300 hover:text-blue-600 active:text-blue-600">
              Waris.
            </span>
          </a>
        </div>

        <ul className='lg:flex sm:hidden gap-7 font-sans font-semibold'>
          {navLinks.map((link) => {
            const sectionId = link.href.replace('#', '');

            return (
              <a
                href={link.href}
                key={link.href}
                className='group relative transition-all duration-300 hover:text-primary active:text-primary active:scale-95'
              >
                {link.label}

                <span
                  className={`absolute left-0 -bottom-0.5 lg:h-0.5 bg-blue-600 transition-all duration-300 ${
                    activeSection === sectionId
                      ? 'w-full'
                      : 'w-0 group-hover:w-full'
                  }`}
                ></span>
              </a>
            )
          })}
        </ul>

        <div className="mode sm:hidden lg:flex">
          <DarkModeToggle size='md' />
        </div>

        {/* For Mobile Screen */}
        <div className="mode sm:flex lg:hidden items-center font-sans!">
          <a
            href="#contact"
            className='transition-all group relative duration-300 hover:text-primary active:text-primary active:scale-95'
          >
            <div className="border-foreground/40 rounded-full px-6 py-3 transition-all duration-300 active:scale-95 active:bg-foreground/10 text-4xl">
              Contact
            </div>
            <span
                  className={`absolute left-0 -bottom-0.5 ml-6 h-1 bg-blue-600  transition-all duration-300 ${
                    activeSection === 'contact'
                      ? 'w-[70%]'
                      : 'w-0 group-hover:w-full'
                  }`}
                ></span>
          </a>

          <a
            href="#skills"
            className='group relative pr-7 transition-all duration-300 hover:text-primary active:text-primary active:scale-95'
          >
            <div className="border border-foreground/40 rounded-full px-6 py-2 transition-all duration-300 active:scale-95 active:bg-foreground/10 text-4xl">
              Stack
            </div>
          </a>

          <DarkModeToggle size='2xl' />
        </div>

      </nav>
    </header>
  )
}

export default Navbar;
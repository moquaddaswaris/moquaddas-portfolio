import React from 'react'
import Button from '../components/Button';
import DarkModeToggle from '../components/DarkMode';

const navLinks = [
  {href: "#home", label: "Home"},
  {href: "#works", label: "Works"},
  {href: "#about", label: "About Me"},
  {href: "#contact", label: "Contact"},
];

const Navbar = () => {
  return (
    <header className='sticky top-0  bg-transparent z-100'>
      <nav className='flex items-center justify-between px-12 py-4 bg-white/10 backdrop-blur-md border-foreground/20 border'>
        <div className="logo -my-4">
        <a href="#home">
            <span className="h-full w-auto font-logo text-3xl font-bold cursor-pointer transition-all duration-400 hover:text-blue-600">
              Waris.
            </span>
          </a>
        </div> 

        <ul className='flex gap-7 font-sans font-semibold'>
          {navLinks.map((link)=>{
            return <a href={link.href} key={link.href} className='group relative hover:text-primary'>
              {link.label}
              <span className='absolute left-0 -bottom-1 h-0.5 w-0 bg-blue-600 transition-all duration-300 group-hover:w-full'></span>
            </a>
          })}
        </ul>
        
        <div className="mode">
          <DarkModeToggle/>
        </div>
      </nav>
    </header>
  )
}

export default Navbar;
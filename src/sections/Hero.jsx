import React from 'react'
import Button from '../components/Button';
import profileImg from "../assets/profile.png";

const Hero = () => {
  return (
    <section id='home' className='min-h-screen bg-amber-00'>
        <div className='flex items-center justify-center gap-4'>

            <div className="text-content h-[50vh] w-[45vw]">
                <div className="name text-8xl font-heading pb-4">Hi, I'm Moquaddas</div>
                <div className="tech-stack font-bold">Full-Stack Developer • ML Enthusiast • Data Science Learner</div>
                <div className="line h-px w-[90%] bg-foreground mb-7 mt-2 opacity-30"></div>
                <div className="about pb-5 text-[18px] font-sans">Exploring the intersection of technology, creativity, and innovation. Building modern web experiences while diving deeper into machine learning and data science.</div>
                <div className='buttons flex gap-4'>
                  <a href="#works">
                    <Button>View Projects</Button>
                  </a>
                  <a href="/Moquaddas_Resume2026.pdf" target='_blank'>
                    <Button variant="secondary">Download Resume</Button>
                  </a>
                </div>
            </div>

            <div className='profile-image h-137.5 w-137.5 overflow-hidden border border-foreground/30 rounded-4xl mt-2 shadow-sm hover:scale-105 transition-transform duration-300'>
              <img className='w-full h-full object-cover' src={profileImg} alt="Moquaddas"/>
            </div>

        </div>

        <div className="handles">
          
        </div>
        <div className="w-[90%] h-px bg-foreground/20 mb-7 mt-20 mx-auto"></div>
    </section>
  )
}

export default Hero;
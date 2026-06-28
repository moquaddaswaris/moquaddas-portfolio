import React from 'react'
import profileImg from "../assets/profile.png";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

const Hero = () => {
  const leftVariants = {
  hidden: { opacity: 0, x: -50 },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  show: { opacity: 1, y: 0 },
};
  return (
    <section id='home' className='min-h-screen bg-amber-00 scroll-mt-18'>
      <motion.div  variants={leftVariants} initial="hidden" animate="show" className='flex flex-col items-center justify-center lg:gap-4 lg:flex-row'>

        <div className="text-content sm:flex sm:flex-col justify-center lg:h-[50vh] lg:w-[45vw] w-[90%]">
          <motion.div variants={itemVariants} className="name lg:text-[110px] sm:text-[11rem] sm:leading-none font-heading lg:pb-4 sm:pb-12 sm:pt-10">
            Hi, I'm Moquaddas
          </motion.div>

          <div className="tech-stack font-bold font-sans! lg:text-xl sm:text-5xl sm:w-200 pt-5">
              <TypeAnimation
              sequence={[
                "< Full Stack Developer />",
                2000,
                "< Machine Learning Enthusiast />",
                2000,
                "< Data Science Learner />",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </div>

          <div className="line sm:h-px lg:p-px w-[90%] bg-primary/60 mb-7 lg:mt-2 sm:mt-4"></div>

          <motion.div variants={itemVariants} className="about pb-9 lg:text-[18px] sm:text-4xl">
            Exploring the intersection of technology, creativity, and innovation.
            Building modern web experiences while diving deeper into machine
            learning and data science.
          </motion.div>

          <motion.div variants={itemVariants} className='buttons flex gap-4 sm:mb-15 sm:mt-20 lg:mt-0 lg:mb-0'>
            <a href="#works">
              <button className="relative overflow-hidden group lg:rounded-3xl font-semibold font-sans! lg:px-5 lg:py-3 bg-buttons text-background hover:opacity-60 active:opacity-80 transition-all duration-300 hover:-translate-y-0.5 active:scale-95 cursor-pointer sm:px-12 sm:py-8 sm:rounded-full sm:text-4xl lg:text-[18px]">
                <span className='relative z-10'>View Projects</span>
                <span className="absolute top-0 -left-full h-full w-1/3 -skew-x-12 bg-white/40 blur-sm transition-all duration-700 group-hover:left-[140%] group-active:left-[140%]" />
              </button>
            </a>

            <a href="/Moquaddas_Resume2026.pdf" target='_blank' rel="noreferrer">
              <button className="group relative overflow-hidden lg:rounded-3xl font-semibold font-sans! lg:px-5 lg:py-3 border border-foreground text-foreground hover:bg-foreground hover:text-background active:bg-foreground active:text-background transition-all duration-300 hover:-translate-y-0.5 active:scale-95 cursor-pointer sm:px-12 sm:py-8 sm:rounded-full sm:text-4xl lg:text-[18px]">
                <span className='relative z-10'>Download Resume</span>
                <span className="absolute top-0 -left-full h-full w-1/3 -skew-x-12 bg-white/40 blur-sm transition-all duration-700 group-hover:left-[140%] group-active:left-[140%]" />
              </button>
            </a>
          </motion.div>
        </div>

        <motion.div 
          animate={{ 
            y: [0, -12, 0],
          }} 
          transition={{
            repeat: Infinity,
            duration: 4,
            ease: "easeInOut",
          }}
          initial={{
            opacity: 0,
            y: 80,
            }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
          className='profile-image lg:h-137.5 lg:w-137.5 sm:h-250 overflow-hidden border border-foreground/30 rounded-4xl mt-2 shadow-sm hover:scale-105 active:scale-95 transition-transform duration-300'>
          <img
            className='w-full h-full object-cover'
            src={profileImg}
            alt="Moquaddas"
          />
        </motion.div>

      </motion.div>

      <div className="handles">

      </div>

      <motion.div initial={{ width:0 }} animate={{ width:"80%" }} className="w-[90%] h-px bg-foreground/20 mb-7 mt-20 mx-auto"></motion.div>
    </section>
  )
}

export default Hero;
import React from 'react';
import CodeCard from '../components/CodeCard';
import { motion } from "framer-motion";

const About = () => {
    const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.4,
      },
    },
  };

  const item = {
    hidden: {
      opacity: 0,
      y: 30,
    },
    show: {
      opacity: 1,
      y: 0,
    },
  };
  return (
    <motion.section
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8,ease: "easeOut" }} 
      id='about' 
      className='min-h-screen flex sm:flex sm:flex-col lg:flex-row gap-15 px-10 lg:justify-center lg:items-center'>
      <div className="about h-auto w-250 lg:px-0 sm:px-5 sm:pb-10">
        <div className='lg:flex gap-2 lg:text-6xl sm:text-9xl lg:pb-4 font-heading sm:pb-15'>
              <motion.h1
                initial={{ x: -80, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="text-primary"
              >
                Get to
              </motion.h1>
              <motion.h1
                initial={{ x: 80, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-foreground/80"
              >
                Know Me
              </motion.h1>
        </div>
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="para flex flex-col gap-6 leading-relaxed font-sans sm:text-[2.5rem] lg:text-[18px]">
          <motion.div variants={item}>
            I'm Moquaddas Tanweer Waris, a B.Tech undergraduate in Computer Science & Design Engineering (2028) at RGIPT. Passionate about full-stack development and machine learning, I enjoy turning ideas into interactive and user-friendly applications.
          </motion.div>
          <motion.div variants={item}>
            My journey began with C and C++, and has expanded into JavaScript, Python, the MERN stack, and modern web technologies. Alongside development, I'm actively strengthening my understanding of Data Structures & Algorithms and exploring the fields of Machine Learning and Data Science.
          </motion.div>
          <motion.div variants={item}>
            When I'm not coding, you'll usually find me learning new technologies, working on personal projects, or experimenting with innovative ideas that challenge my skills and creativity.
          </motion.div>
        </motion.div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0, x: 100 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.7,
          type: "spring",
          stiffness: 80,
        }}
       className='flex flex-col lg:gap-5 sm:gap-20 sm:pt-10 lg:pt-0'>

      <CodeCard title={"~/education"} code={
      `Institution : RGIPT - An Institue of National
              Importance.
Degree      : B.Tech in Computer Science
              and Design Engineering
Duration    : 2024 - 2028`}/>

      <CodeCard title={"~/interests"} code={`> Data Science
> Web Development
> Machine Learning
> Open Source
> UI/UX Design`}/>

      </motion.div>
    </motion.section>
  )
}

export default About

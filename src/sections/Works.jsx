import React, { Component } from 'react';
import ProjectCard from '../components/ProjectCard';
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const scene = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuxzz1Zz5OetMSMPT6iLfYJTc8RN1zJYI9eEl6frBexA&s=10";


const projects = [
  {
    title: "The Aura Bot",
    desc: "A high-speed Line Following Robot (LFR) designed to autonomously navigate tracks with precision and speed. The robot utilizes advanced sensor arrays and optimized control algorithms to detect and follow paths accurately, ensuring smooth turns, rapid response times, and stable performance in competitive environments.",
    image: scene,
    stackKeys: ["Arduino", "C++", "IR Sensors", "PID Control", "Motor Driver", "DC Motors"],
    demoLink: "https://moquaddaswaris.com",
    demoText: "Live Demo",
    githubLink: "https://github.com/yourusername/aura-bot",
  },
  {
    title: "Movie Recommender",
    desc: "A Machine Learning project that recommends movies using vectorization and cosine similarity. Movie features are converted into numerical vectors, and similarity scores are calculated to suggest movies that closely match a user's selected title, enabling personalized movie recommendations.",
    image: scene,
    stackKeys: ["Python", "Pandas", "NumPy", "Scikit-learn", "NLTK", "CountVectorizer", "Cosine Similarity", "Streamlit"],
    demoLink: "https://moquaddaswaris.com",
    demoText: "Live Demo",
    githubLink: "https://github.com/yourusername/ieee-platform",
  },
  {
    title: "Portfolio Website",
    desc: "A modern and responsive personal portfolio website showcasing my projects, skills, and experience. Built with a clean UI, smooth animations, and optimized performance, it provides an engaging platform to highlight my work, technical expertise, and contact information.",
    image: scene,
    stackKeys: ["React", "TailwindCSS", "JavaScript", "Vite", "React Icons", "GitHub Pages"],
    demoLink: "https://moquaddaswaris.com",
    demoText: "Portfolio",
    githubLink: "https://github.com/yourusername/portfolio",
  },
  {
    title: "Task Manager",
    desc: "A full-stack task management application.",
    image: scene,
    stackKeys: ["React", "Node.js", "MongoDB"],
    demoLink: "https://taskmanager-demo.com",
    demoText: "Live Demo",
    githubLink: "https://github.com/yourusername/task-manager",
  },
  {
    title: "Perfect Guess Game",
    desc: "A simple command-line Number Guessing Game built in Python where players try to guess a randomly generated number within a limited number of attempts. The game provides hints after each guess, making it an interactive way to practice Python fundamentals such as loops, conditionals, and user input handling.",
    image: scene,
    stackKeys: ["Python", "Random Module", "CLI"],
    demoLink: "https://weather-demo.com",
    demoText: "Live Demo",
    githubLink: "https://github.com/yourusername/weather-dashboard",
  },
];

const Works = () => {
  return (
    <section id='works' className='min-h-screen scroll-mt-18'>
      <div className='lg:pb-15 sm:pb-20 mx-auto text-center flex flex-col items-center'>
        <div className='lg:text-7xl sm:text-8xl font-heading mb-3 sm:mt-7 lg:mt-2 lg:flex-row sm:flex sm:flex-col sm:justify-start'>
          <h1 className='text-primary/95'>Projects &</h1>
          <h1 className='text-foreground/70'>Innovations.</h1>
        </div>

        <p className='font-sans lg:w-162 sm:w-230 lg:text-base sm:text-[2.5rem] sm:leading-none'>
          A collection of projects that demonstrate my skills in software
          development, robotics, and electronics. Each project represents a
          unique challenge solved through careful design, technical expertise,
          and a drive to create meaningful solutions.
        </p>
      </div>

      <div className='flex lg:gap-8 sm:gap-15 flex-wrap justify-center items-center pb-20'>
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            desc={project.desc}
            image={project.image}
            stackKeys={project.stackKeys}
            demoLink={project.demoLink}
            demoText={project.demoText}
            githubLink={project.githubLink}
          />
        ))}
      </div>

      <div className='lg:hidden sm:flex'>
        
      </div>
    </section>
  );
};

export default Works;
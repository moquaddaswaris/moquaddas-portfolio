import React from 'react';
import ProjectCard from '../components/ProjectCard';

const scene = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuxzz1Zz5OetMSMPT6iLfYJTc8RN1zJYI9eEl6frBexA&s=10";

const description =
  "Deployed the official RGIPT IEEE chapter platform with event registration, admin CMS, Canvas API dynamic ID card generation, and SendGrid email pipeline; 90 confirmed registrations, 1,000+ total visitors.";

const projects = [
  {
    title: "The Aura Bot",
    desc: description,
    image: scene,
    stackKeys: ["React", "TailwindCSS", "Vite"],
    demoLink: "https://moquaddaswaris.com",
    demoText: "Live Demo",
    githubLink: "https://github.com/yourusername/aura-bot",
  },
  {
    title: "IEEE RGIPT Platform",
    desc: description,
    image: scene,
    stackKeys: ["React", "Node.js", "MongoDB"],
    demoLink: "https://moquaddaswaris.com",
    demoText: "Live Demo",
    githubLink: "https://github.com/yourusername/ieee-platform",
  },
  {
    title: "Portfolio Website",
    desc: "Personal portfolio showcasing projects and skills.",
    image: scene,
    stackKeys: ["React", "TailwindCSS", "Vite"],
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
    title: "Weather Dashboard",
    desc: "Real-time weather forecasting dashboard with API integration.",
    image: scene,
    stackKeys: ["React", "TailwindCSS", "OpenWeather API"],
    demoLink: "https://weather-demo.com",
    demoText: "Live Demo",
    githubLink: "https://github.com/yourusername/weather-dashboard",
  },
];

const Works = () => {
  return (
    <section id='works' className='min-h-screen scroll-mt-18'>
      <div className='pb-15 mx-auto w-162 text-center'>
        <div className='text-7xl font-heading mb-3 flex justify-center gap-4'>
          <h1>Projects &</h1>
          <h1 className='text-foreground/70'>Innovations.</h1>
        </div>

        <p className='font-sans'>
          A collection of projects that demonstrate my skills in software
          development, robotics, and electronics. Each project represents a
          unique challenge solved through careful design, technical expertise,
          and a drive to create meaningful solutions.
        </p>
      </div>

      <div className='flex gap-8 flex-wrap justify-center items-center pb-20'>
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

      <div className="w-[90%] h-px bg-foreground/20 mb-7 mx-auto"></div>
    </section>
  );
};

export default Works;
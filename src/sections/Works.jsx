import React from "react";
import ProjectCard from "../components/ProjectCard";

const scene = "/projects/default.jpg";

const projects = [
  {
    title: "Non-Profit Organization Website",
    desc: "A modern and responsive website developed for a charitable trust to establish its digital presence and communicate its mission, vision, programs, and community initiatives. The platform includes dedicated sections for the foundation, membership and volunteering, online donations, and a secure payment experience, with a focus on accessibility, transparency, and responsive design.",
    image: "/projects/azmat-e-dewa.jpg",
    stackKeys: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB",
      "Razorpay",
      "Git",
      "GitHub",
    ],
    demoLink: "https://azmatedewa.in",
    demoText: "Visit Website",
    githubLink: "https://github.com/moquaddaswaris/azmat-e-dewa-foundation",
  },

  {
    title: "Cinescope Movie Recommender",
    desc: "A Machine Learning-based movie recommendation system that suggests similar movies based on their genres, keywords, overview, cast, and crew. The project uses text vectorization and cosine similarity to analyze movie features and generate relevant recommendations from a large movie dataset.",
    image: "/projects/cinescope.jpg",
    stackKeys: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Cosine Similarity"
    ],
    demoLink: "https://cinescope-movie-recommender.vercel.app/",
    demoText: "Live Demo",
    githubLink: "https://github.com/moquaddaswaris/cinescope-movie-recommender",
  },

  {
    title: "The Aura Bot",
    desc: "A high-speed Line Following Robot (LFR) designed to autonomously navigate tracks with precision and speed. The robot utilizes advanced sensor arrays and optimized control algorithms to detect and follow paths accurately, ensuring smooth turns, rapid response times, and stable performance in competitive environments.",
    image: "/projects/aura-bot.jpeg",
    stackKeys: ["Arduino","STM32", "C", "IR Sensors", "PID Control", "Motor Driver", "DC Motors"],
    demoLink: "https://www.linkedin.com/posts/moquaddaswaris_urjotsav2025-urjasangam-linefollowerbot-activity-7412516539536441344-q6CE?utm_source=share&utm_medium=member_desktop&rcm=ACoAAE67pXABiddwpQscJv7MTA0l9ouUrruNvUA",
    demoText: "Live Demo",
    githubLink: "https://github.com/moquaddaswaris/project_blaze_iitb",
  },

  {
    title: "Portfolio Website",
    desc: "A modern and responsive personal portfolio website showcasing my projects, skills, and experience. Built with a clean UI, smooth animations, and optimized performance, it provides an engaging platform to highlight my work, technical expertise, and contact information.",
    image: "/projects/portfolio.png",
    stackKeys: ["React", "TailwindCSS", "JavaScript", "Vite", "React Icons", "GitHub Pages"],
    demoLink: "https://moquaddaswaris.netlify.app",
    demoText: "Portfolio",
    githubLink: "https://github.com/moquaddaswaris/moquaddas-portfolio",
  },

  {
    title: "Task Manager",
    desc: "A full-stack task management application.",
    image: scene,
    stackKeys: ["React", "Node.js", "MongoDB"],
    demoLink: "https://taskmanager-demo.com",
    demoText: "Live Demo",
    githubLink: "https://github.com/moquaddaswaris",
  },

  {
    title: "Perfect Guess Game",
    desc: "A simple command-line Number Guessing Game built in Python where players try to guess a randomly generated number within a limited number of attempts. The game provides hints after each guess, making it an interactive way to practice Python fundamentals such as loops, conditionals, and user input handling.",
    image: scene,
    stackKeys: ["Python", "Random Module", "CLI"],
    demoLink: "",
    demoText: "Live Demo",
    githubLink: "https://github.com/moquaddaswaris/the-perfect-guess-game",
  },
];

const Works = () => {
  return (
    <section id="works" className="min-h-screen scroll-mt-18">
      <div className="lg:pb-15 sm:pb-20 mx-auto text-center flex flex-col items-center">
        <h1 className="lg:text-7xl sm:text-8xl font-heading mb-3 sm:mt-7 lg:mt-2 lg:flex-row sm:flex sm:flex-col sm:justify-start">
          <span className="text-primary/95 block">Projects &</span>
          <span className="text-foreground/70 block">Innovations.</span>
        </h1>

        <p className="font-sans px-7 lg:px-80 lg:text-base text-[2.5rem] leading-none">
          A collection of projects that demonstrate my skills in software
          development, robotics, and electronics. Each project represents a
          unique challenge solved through careful design, technical expertise,
          and a drive to create meaningful solutions.
        </p>
      </div>

      <div className="flex lg:gap-8 gap-15 flex-wrap justify-center items-center pb-20">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
};

export default Works;
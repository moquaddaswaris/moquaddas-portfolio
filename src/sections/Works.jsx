import { motion } from "framer-motion";
import ProjectCard from "../components/ProjectCard";
import { PROJECTS } from "../data/projects";

const projectsGrid = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const projectItem = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const Works = () => {
  return (
    <section id="works" className="min-h-screen scroll-mt-18 overflow-x-clip bg-surface/35 pt-10">
      <div className="lg:pb-15 sm:pb-20 mx-auto text-center flex flex-col items-center">
        <h2 className="lg:text-7xl sm:text-8xl font-heading mb-3 sm:mt-7 lg:mt-2 lg:flex-row sm:flex sm:flex-col sm:justify-start lg:gap-4">
          <motion.span
            initial={{ x: -80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-primary/95 block"
          >
            Projects &
          </motion.span>
          <motion.span
            initial={{ x: 80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-foreground/70 block"
          >
            Innovations.
          </motion.span>
        </h2>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="font-sans px-7 lg:px-80 lg:text-base text-[2rem] leading-none"
        >
          A collection of projects that demonstrate my skills in software
          development, robotics, and electronics. Each project represents a
          unique challenge solved through careful design, technical expertise,
          and a drive to create meaningful solutions.
        </motion.p>
      </div>

      <motion.div
        variants={projectsGrid}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="flex lg:gap-8 gap-15 flex-wrap justify-center items-stretch pb-20"
      >
        {PROJECTS.map((project) => (
          <motion.div
            key={project.title}
            variants={projectItem}
            className="w-full lg:w-auto flex justify-center"
          >
            <ProjectCard {...project} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Works;

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import ProjectCard from "../components/ProjectCard";
import { PROJECTS } from "../data/projects";
import { smoothScrollTo } from "../utils/scrollToSection";

const MOBILE_INITIAL_COUNT = 3;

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
  const [showAllMobile, setShowAllMobile] = useState(false);
  const extraRef = useRef(null);
  const initialProjects = PROJECTS.slice(0, MOBILE_INITIAL_COUNT);
  const extraProjects = PROJECTS.slice(MOBILE_INITIAL_COUNT);
  const remainingCount = extraProjects.length;

  const handleToggleMobile = () => {
    if (showAllMobile) {
      setShowAllMobile(false);
      smoothScrollTo("works");
    } else {
      setShowAllMobile(true);
      requestAnimationFrame(() => {
        setTimeout(() => {
          smoothScrollTo(extraRef.current, 96);
        }, 120);
      });
    }
  };

  return (
    <section id="works" className="min-h-screen scroll-mt-18 overflow-x-clip">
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
        className={`flex lg:gap-8 gap-15 flex-wrap justify-center items-stretch ${
          remainingCount > 0 ? "pb-12 lg:pb-20" : "pb-20"
        }`}
      >
        {initialProjects.map((project) => (
          <motion.div
            key={project.title}
            variants={projectItem}
            className="w-full lg:w-auto flex justify-center"
          >
            <ProjectCard {...project} />
          </motion.div>
        ))}

        {/* Desktop always renders remaining cards inside the flex grid */}
        {extraProjects.map((project) => (
          <motion.div
            key={project.title}
            variants={projectItem}
            className="hidden lg:flex lg:w-auto justify-center"
          >
            <ProjectCard {...project} />
          </motion.div>
        ))}
      </motion.div>

      {/* Mobile smooth height + staggered reveal for extra cards */}
      <div ref={extraRef} className="lg:hidden w-full">
        {remainingCount > 0 && (
          <AnimatePresence initial={false}>
            {showAllMobile && (
              <motion.div
                key="extra-mobile-projects"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="w-full overflow-hidden"
              >
              <div className="flex flex-col items-center gap-15 pt-3 pb-12">
                {extraProjects.map((project, index) => (
                  <motion.div
                    key={project.title}
                    initial={{ opacity: 0, y: 28, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 16, scale: 0.97 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.06,
                      ease: "easeOut",
                    }}
                    className="w-full flex justify-center"
                  >
                    <ProjectCard {...project} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
          </AnimatePresence>
        )}
      </div>

      {remainingCount > 0 && (
        <motion.div
          layout
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center pb-20 lg:hidden"
        >
          <button
            type="button"
            onClick={handleToggleMobile}
            className="inline-flex items-center justify-center gap-3 relative overflow-hidden group rounded-full font-semibold font-sans! px-12 py-7 text-3xl sm:text-4xl bg-[#3a2e23] dark:bg-buttons text-background hover:opacity-85 active:opacity-90 transition-all duration-300 hover:-translate-y-0.5 active:scale-95 cursor-pointer shadow-md"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={showAllMobile ? "less" : "more"}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="relative z-10 flex items-center gap-3"
              >
                {showAllMobile ? (
                  <>
                    <span>Show Less</span>
                    <ChevronUp className="w-8 h-8" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    <span>View More ({remainingCount})</span>
                    <ChevronDown className="w-8 h-8" aria-hidden="true" />
                  </>
                )}
              </motion.span>
            </AnimatePresence>
            <span className="absolute top-0 -left-full h-full w-1/3 -skew-x-12 bg-white/40 blur-sm transition-all duration-700 group-hover:left-[140%] group-active:left-[140%]" />
          </button>
        </motion.div>
      )}
    </section>
  );
};

export default Works;

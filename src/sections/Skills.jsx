import { motion } from "framer-motion";
import SkillCard from "../components/SkillCard";
import { SKILL_CATEGORIES } from "../data/skills";

const gridContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const cardItem = {
  hidden: { opacity: 0, y: 25, scale: 0.9 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};

const Skills = () => {
  return (
    <section id="skills" className="min-h-screen overflow-x-clip">
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-[90%] h-px bg-foreground/20 mb-7 mx-auto origin-center"
      ></motion.div>

      <div className="lg:flex">
        <div className="lg:w-30 lg:whitespace-nowrap lg:h-screen sm:pt-10 flex flex-col lg:justify-center sm:justify-start lg:items-center sm:pl-8 lg:pl-0">
          <motion.h2
            initial={{ x: -80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              type: "spring",
            }}
            className="heading lg:text-4xl sm:text-6xl lg:pb-5 sm:m-0 lg:-rotate-90 font-sans font-bold lg:flex sm:text-start gap-3"
          >
            <span className="lg:text-primary/80 sm:text-primary block">
              TECHNOLOGIES
            </span>
            <span className="text-foreground/70 block">I USE</span>
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-40 sm:w-70 sm:mt-2 sm:mb-15 lg:mb-0 lg:h-1.5 sm:h-2 bg-primary/90 lg:-rotate-90 lg:ml-9 text-center lg:mt-7"
          ></motion.div>
        </div>

        <div className="tech-stack w-full lg:flex-1 px-6 sm:px-10 lg:pl-0 lg:pr-10">
          {SKILL_CATEGORIES.map(({ category, items }, index) => {
            const isLast = index === SKILL_CATEGORIES.length - 1;

            return (
              <div key={category}>
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="font-bold lg:pb-3 sm:pb-6 lg:text-xl sm:text-5xl text-foreground/70"
                >
                  {category}
                </motion.h3>
                <motion.div
                  variants={gridContainer}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.15 }}
                  className={`grid grid-cols-3 gap-4 sm:gap-5 lg:flex lg:flex-wrap lg:gap-5 ${
                    isLast ? "pb-16" : "pb-10"
                  }`}
                >
                  {items.map((skill) => (
                    <motion.div
                      key={`${category}-${skill.title}`}
                      variants={cardItem}
                    >
                      <SkillCard
                        title={skill.title}
                        Icon={skill.Icon}
                        color={skill.color}
                      />
                    </motion.div>
                  ))}
                </motion.div>
                {!isLast && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="w-[70%] h-px lg:bg-foreground/20 sm:bg-primary/50 mb-10 mx-auto origin-center"
                  ></motion.div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-[90%] h-px bg-foreground/20 mb-7 mx-auto origin-center"
      ></motion.div>
    </section>
  );
};

export default Skills;

import { motion } from "framer-motion";
import CodeCard from "../components/CodeCard";
import { ABOUT_CARDS, ABOUT_PARAGRAPHS } from "../data/profile";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.4,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

const About = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      id="about"
      className="min-h-screen bg-surface/45 flex sm:flex sm:flex-col lg:flex-row lg:gap-12 gap-15 px-6 sm:px-10 py-16 lg:py-0 lg:justify-center lg:items-center overflow-x-clip"
    >
      <div className="about h-auto w-full lg:flex-1 lg:max-w-3xl lg:px-0 sm:px-5 sm:pb-10">
        <h2 className="lg:flex gap-2 lg:text-6xl sm:text-9xl lg:pb-4 font-heading sm:pb-15">
          <motion.span
            initial={{ x: -80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-primary block"
          >
            Get to
          </motion.span>
          <motion.span
            initial={{ x: 80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-foreground/80 block"
          >
            Know Me
          </motion.span>
        </h2>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="para flex flex-col gap-6 leading-relaxed font-sans sm:text-[2.5rem] lg:text-[18px]"
        >
          {ABOUT_PARAGRAPHS.map((paragraph, index) => (
            <motion.div key={index} variants={item}>
              {paragraph}
            </motion.div>
          ))}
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
        className="flex flex-col w-full lg:w-auto lg:shrink-0 lg:gap-5 sm:gap-20 sm:pt-10 lg:pt-0"
      >
        {ABOUT_CARDS.map((card) => (
          <CodeCard key={card.title} title={card.title} code={card.code} />
        ))}
      </motion.div>
    </motion.section>
  );
};

export default About;

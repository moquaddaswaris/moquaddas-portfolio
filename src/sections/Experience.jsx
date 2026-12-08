import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { ACHIEVEMENTS, EXPERIENCES } from "../data/experience";

const Experience = () => {
  const [openId, setOpenId] = useState(null);

  const toggleRow = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="experience"
      className="min-h-screen scroll-mt-18 overflow-x-clip pb-20"
    >
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-[90%] h-px bg-espresso/20 mb-7 mx-auto origin-center"
      ></motion.div>

      <div className="lg:pb-15 sm:pb-20 mx-auto text-center flex flex-col items-center">
        <h2 className="lg:text-7xl sm:text-8xl font-heading mb-3 sm:mt-7 lg:mt-2 lg:flex-row sm:flex sm:flex-col sm:justify-start lg:gap-4">
          <motion.span
            initial={{ x: -80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-primary/95 block"
          >
            Experience &amp;
          </motion.span>
          <motion.span
            initial={{ x: 80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-foreground/70 block"
          >
            Achievements.
          </motion.span>
        </h2>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="font-sans px-7 lg:px-80 lg:text-base text-[2rem] leading-none"
        >
          Leadership roles, production web engineering, and competition
          milestones across robotics, UAVs, and full-stack development. Each
          milestone reflects real-world delivery, engineering rigor, and teamwork.
        </motion.p>
      </div>

      <div className="w-[90%] max-w-7xl mx-auto">
        {/* Experience Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-14 lg:mb-14"
        >
          <h3 className="font-sans font-bold lg:pb-4 sm:pb-6 pb-4 lg:text-xl sm:text-[2.65rem] text-4xl text-foreground/70">
            Experience
          </h3>

          <div className="border-b border-espresso/20">
            {EXPERIENCES.map((exp) => {
              const isOpen = openId === exp.id;

              return (
                <div key={exp.id} className="border-t border-espresso/20">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleRow(exp.id)}
                    className="group w-full py-6 sm:py-7 lg:py-5 px-3 rounded-xl flex items-start sm:items-center justify-between gap-4 text-left cursor-pointer hover:bg-surface/40 active:bg-surface/50 active:scale-[0.99] transition-all duration-200"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h4 className="font-sans font-semibold text-3xl sm:text-[2.5rem] lg:text-xl text-primary group-hover:text-blue-600 group-active:text-blue-600 transition-colors duration-200 leading-tight">
                          {exp.role}
                        </h4>
                        <span className="font-sans font-semibold text-2xl sm:text-[1.65rem] lg:text-sm text-espresso dark:text-primary/90">
                          · {exp.organization}
                        </span>
                      </div>

                      <p className="font-sans text-2xl sm:text-[1.65rem] lg:text-sm text-secondary mt-1.5 lg:mt-1 leading-snug">
                        {exp.summary}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 lg:gap-5 shrink-0 pt-1 sm:pt-0">
                      {exp.period && (
                        <span className="hidden sm:inline-flex items-center font-sans font-medium text-2xl sm:text-[1.55rem] lg:text-sm text-secondary">
                          {exp.period}
                        </span>
                      )}

                      <span
                        aria-hidden="true"
                        className={`text-secondary group-hover:text-primary group-active:text-primary transition-transform duration-300 ${isOpen ? "rotate-45 text-blue-600" : ""
                          }`}
                      >
                        <Plus className="w-8 h-8 lg:w-5 lg:h-5" />
                      </span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="pb-7 lg:pb-6 px-3 pr-4">
                          {exp.period && (
                            <p className="sm:hidden font-sans font-medium text-xl text-secondary mb-3">
                              {exp.period}
                            </p>
                          )}

                          <ul className="space-y-2.5 lg:space-y-1.5 font-sans text-2xl sm:text-[1.7rem] lg:text-[15px] leading-snug lg:leading-relaxed text-primary/85">
                            {exp.highlights.map((point) => (
                              <li key={point} className="flex items-start gap-3">
                                <span
                                  aria-hidden="true"
                                  className="text-blue-600 font-bold select-none shrink-0"
                                >
                                  ›
                                </span>
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>

                          {exp.siteUrl && (
                            <a
                              href={exp.siteUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 mt-4 lg:mt-3 font-sans font-semibold text-xl sm:text-2xl lg:text-sm text-blue-600 hover:underline active:underline"
                            >
                              <span>{exp.siteLabel || exp.siteUrl}</span>
                              <ArrowUpRight className="w-5 h-5 lg:w-4 lg:h-4" />
                            </a>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Achievements Minimal List */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <h3 className="font-sans font-bold lg:pb-4 sm:pb-6 pb-4 lg:text-xl sm:text-[2.65rem] text-4xl text-foreground/70">
            Achievements
          </h3>

          <div className="border-b border-espresso/20">
            {ACHIEVEMENTS.map((item) => (
              <div
                key={item.id}
                className="group border-t border-espresso/20 py-5 sm:py-6 lg:py-4 px-3 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-all duration-200 hover:pl-5 active:pl-5 hover:bg-surface/40 active:bg-surface/50"
              >
                <div className="flex items-baseline gap-3.5 lg:gap-4 min-w-0">
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline-block w-4 h-px bg-foreground/40 self-center transition-all duration-300 group-hover:w-7 group-active:w-7 group-hover:bg-primary group-active:bg-primary shrink-0"
                  />
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 min-w-0">
                    <h4 className="font-sans font-semibold text-3xl sm:text-[2.5rem] lg:text-xl text-primary leading-tight">
                      {item.title}
                    </h4>
                    <span className="font-sans font-semibold text-2xl sm:text-[1.65rem] lg:text-sm text-espresso dark:text-primary/85">
                      · {item.context}
                    </span>
                  </div>
                </div>

                <span className="font-sans font-semibold text-2xl sm:text-[1.65rem] lg:text-sm text-primary/90 sm:text-right shrink-0">
                  {item.metric}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;

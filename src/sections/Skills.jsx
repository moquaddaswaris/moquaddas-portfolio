import React from "react";
import SkillCard from "../components/SkillCard";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaPython,
  FaDatabase,
  FaBootstrap ,
} from "react-icons/fa";

import {
  SiC,
  SiCplusplus,
  SiMongodb,
  SiExpress,
  SiGit,
  SiMysql,
  SiGithub,
  SiAutodesk,
  SiArduino,
  SiNumpy,
  SiPandas,
  SiScikitlearn,
  SiOpencv,
  SiJupyter,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { DiVisualstudio } from "react-icons/di";
import { RiTailwindCssFill } from "react-icons/ri";
import { FaUnity } from "react-icons/fa6";
import { TbChartHistogram } from "react-icons/tb";
import { motion } from "framer-motion";


const Skills = () => {
    const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.06,
      },
    },
  };

  const item = {
    hidden: {
      opacity: 0,
      y: 25,
      scale: 0.9,
    },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.4,
      },
    },
  };
  return (
    <section id="skills" className="min-h-screen">
    <div className="w-[90%] h-px bg-foreground/20 mb-7 mx-auto"></div>
      <div className="lg:flex">
          <div className="lg:w-30 lg:whitespace-nowrap lg:h-screen sm:pt-10 flex flex-col lg:justify-center sm:justify-start lg:items-center sm:pl-8 lg:pl-0">
            <motion.div 
                initial={{ x: -80, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                type: "spring",
              }}
              className="heading lg:text-4xl sm:text-6xl lg:pb-5 sm:m-0 lg:-rotate-90 font-sans font-bold lg:flex sm:text-start gap-3">
              <h1 className="lg:text-primary/80 sm:text-primary">TECHNOLOGIES</h1>
              <h1 className="text-foreground/70">I USE</h1>
            </motion.div> 
            <motion.div 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-40 sm:w-70 sm:mt-2 sm:mb-15 lg:mb-0 lg:h-1.5 sm:h-2 bg-primary/90 lg:-rotate-90 lg:ml-9 text-center lg:mt-7">
            </motion.div>
          </div>

          <div className="tech-stack sm:pl-10 lg:pl-0">
            <h1 className="font-bold lg:pb-3 sm:pb-6 lg:text-xl sm:text-5xl text-foreground/70">Languages</h1>
            <div className="flex lg:gap-5 sm:gap-x-10 sm:gap-y-5 flex-wrap pb-10">
              <SkillCard title="C" Icon={SiC} color="text-blue-500" />
              <SkillCard title="C++" Icon={SiCplusplus} color="text-blue-500" />
              <SkillCard title="HTML" Icon={FaHtml5} color="text-orange-500" />
              <SkillCard title="CSS" Icon={FaCss3Alt} color="text-blue-500" />
              <SkillCard title="JavaScript" Icon={FaJs} color="text-yellow-400" />
              <SkillCard title="SQL" Icon={FaDatabase} color="text-[#00758F]" />
              <SkillCard title="Python" Icon={FaPython} color="text-yellow-500" />
            </div>
            <div className="w-[70%] h-px lg:bg-foreground/20 sm:bg-primary/50 mb-10 mx-auto"></div>

            <h1 className="font-bold lg:pb-3 sm:pb-6 lg:text-xl sm:text-5xl text-foreground/70">Development</h1>
            <div className="flex lg:gap-5 sm:gap-x-10 sm:gap-y-5 flex-wrap pb-10"> 
              <SkillCard title="Tailwind CSS" Icon={RiTailwindCssFill} color="text-[#38BDF8]" />
              <SkillCard title="Bootstrap" Icon={FaBootstrap} color="text-[#7952B3]" />
              <SkillCard title="JavaScript" Icon={FaJs} color="text-yellow-400" />
              <SkillCard title="React" Icon={FaReact} color="text-cyan-400" />
              <SkillCard title="Node.js" Icon={FaNodeJs} color="text-green-500" />
              <SkillCard title="Express.js" Icon={SiExpress} color="text-gray-500" />
              <SkillCard title="MySQL" Icon={SiMysql} color="text-[#00758F]" />
              <SkillCard title="MongoDB" Icon={SiMongodb} color="text-[#00684A]" />
            </div>
            <div className="w-[70%] h-px lg:bg-foreground/20 sm:bg-primary/50 mb-10 mx-auto"></div>


            <h1 className="font-bold lg:pb-3 sm:pb-6 lg:text-xl sm:text-5xl text-foreground/70">Tools</h1>
            <div className="flex lg:gap-5 sm:gap-x-10 sm:gap-y-5 flex-wrap pb-10">
              <SkillCard title="Git" Icon={SiGit} color="text-orange-600" />
              <SkillCard title="GitHub" Icon={SiGithub} color="text-foreground" />
              <SkillCard title="MySQL" Icon={SiMysql} color="text-[#00758F]" />
              <SkillCard title="Autodesk Maya" Icon={SiAutodesk} color="text-[#2E6B7F]" />
              <SkillCard title="VS Code" Icon={VscVscode } color="text-[#0098FF]" />
              <SkillCard title="Visual Studio" Icon={DiVisualstudio } color="text-[#5C2D91]/90" />
              <SkillCard title="Unity" Icon={FaUnity } color="text-[#222c37]/90" />
              <SkillCard title="Arduino IDE" Icon={SiArduino} color="text-[#00979D]" />
              <SkillCard title="Jupyter Notebook" Icon={SiJupyter} color="text-[#F37626]" />
            </div>
            <div className="w-[70%] h-px lg:bg-foreground/20 sm:bg-primary/50 mb-10 mx-auto"></div>

            <h1 className="font-bold lg:pb-3 sm:pb-6 lg:text-xl sm:text-5xl text-foreground/70">Libraries</h1>
            <div className="flex lg:gap-5 sm:gap-x-10 sm:gap-y-5 flex-wrap pb-16">
              <SkillCard title="NumPy" Icon={SiNumpy} color="text-[#4D77CF]" />
              <SkillCard title="Pandas" Icon={SiPandas} color="text-[#150458]" />
              <SkillCard title="Matplotlib" Icon={TbChartHistogram} color="text-[#11557C]" />
              <SkillCard title="Scikit-learn" Icon={SiScikitlearn} color="text-[#F7931E]" />
              <SkillCard title="OpenCV" Icon={SiOpencv} color="text-[#5C3EE8]" />
            </div>
        </div>

      </div>
      <div className="w-[90%] h-px bg-foreground/20 mb-7 mx-auto"></div>
    </section>
  );
};

export default Skills;
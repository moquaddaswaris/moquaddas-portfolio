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



const Skills = () => {
  return (
    <section id="skills" className="min-h-screen">
      <div className="w-[90%] h-px bg-foreground/20 mb-7 mx-auto"></div>
      <div className="flex">
          <div className="w-30 whitespace-nowrap h-screen flex flex-col justify-center items-center">
            <div className="heading text-4xl text-center pb-5 -rotate-90 font-sans">TECHNOLOGIES I USE</div> 
            <div className="w-40 h-2 bg-primary/90 -rotate-90 ml-9 text-center mt-7"></div>
          </div>

          <div className="tech-stack">
            <h1 className="font-bold pb-3 text-xl text-foreground/70">Languages</h1>
            <div className="flex gap-5 flex-wrap pb-10">
              <SkillCard title="C" Icon={SiC} color="text-blue-500" />
              <SkillCard title="C++" Icon={SiCplusplus} color="text-blue-500" />
              <SkillCard title="HTML" Icon={FaHtml5} color="text-orange-500" />
              <SkillCard title="CSS" Icon={FaCss3Alt} color="text-blue-500" />
              <SkillCard title="JavaScript" Icon={FaJs} color="text-yellow-400" />
              <SkillCard title="SQL" Icon={FaDatabase} color="text-[#00758F]" />
              <SkillCard title="Python" Icon={FaPython} color="text-yellow-500" />
            </div>
            <div className="w-[70%] h-px bg-foreground/20 mb-10 mx-auto"></div>

            <h1 className="font-bold pb-3 text-xl text-foreground/70">Development</h1>
            <div className="flex gap-5 flex-wrap pb-10"> 
              <SkillCard title="Tailwind CSS" Icon={RiTailwindCssFill} color="text-[#38BDF8]" />
              <SkillCard title="Bootstrap" Icon={FaBootstrap} color="text-[#7952B3]" />
              <SkillCard title="JavaScript" Icon={FaJs} color="text-yellow-400" />
              <SkillCard title="React" Icon={FaReact} color="text-cyan-400" />
              <SkillCard title="Node.js" Icon={FaNodeJs} color="text-green-500" />
              <SkillCard title="Express.js" Icon={SiExpress} color="text-gray-500" />
              <SkillCard title="MySQL" Icon={SiMysql} color="text-[#00758F]" />
              <SkillCard title="MongoDB" Icon={SiMongodb} color="text-[#00684A]" />
            </div>
            <div className="w-[70%] h-px bg-foreground/20 mb-10 mx-auto"></div>


            <h1 className="font-bold pb-3 text-xl text-foreground/70">Tools</h1>
            <div className="flex gap-5 flex-wrap pb-10">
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
            <div className="w-[70%] h-px bg-foreground/20 mb-10 mx-auto"></div>

            <h1 className="font-bold pb-3 text-xl text-foreground/70">Libraries</h1>
            <div className="flex gap-5 flex-wrap pb-16">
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
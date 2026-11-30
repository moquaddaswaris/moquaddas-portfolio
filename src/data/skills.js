import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaPython,
  FaDatabase,
  FaBootstrap,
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

export const SKILL_CATEGORIES = [
  {
    category: "Languages",
    items: [
      { title: "C", Icon: SiC, color: "text-blue-500" },
      { title: "C++", Icon: SiCplusplus, color: "text-blue-500" },
      { title: "HTML", Icon: FaHtml5, color: "text-orange-500" },
      { title: "CSS", Icon: FaCss3Alt, color: "text-blue-500" },
      { title: "JavaScript", Icon: FaJs, color: "text-yellow-400" },
      { title: "SQL", Icon: FaDatabase, color: "text-[#00758F]" },
      { title: "Python", Icon: FaPython, color: "text-yellow-500" },
    ],
  },
  {
    category: "Development",
    items: [
      { title: "Tailwind CSS", Icon: RiTailwindCssFill, color: "text-[#38BDF8]" },
      { title: "Bootstrap", Icon: FaBootstrap, color: "text-[#7952B3]" },
      { title: "JavaScript", Icon: FaJs, color: "text-yellow-400" },
      { title: "React", Icon: FaReact, color: "text-cyan-400" },
      { title: "Node.js", Icon: FaNodeJs, color: "text-green-500" },
      { title: "Express.js", Icon: SiExpress, color: "text-gray-500" },
      { title: "MySQL", Icon: SiMysql, color: "text-[#00758F]" },
      { title: "MongoDB", Icon: SiMongodb, color: "text-[#00684A]" },
    ],
  },
  {
    category: "Tools",
    items: [
      { title: "Git", Icon: SiGit, color: "text-orange-600" },
      { title: "GitHub", Icon: SiGithub, color: "text-foreground" },
      { title: "MySQL", Icon: SiMysql, color: "text-[#00758F]" },
      { title: "Autodesk Maya", Icon: SiAutodesk, color: "text-[#2E6B7F]" },
      { title: "VS Code", Icon: VscVscode, color: "text-[#0098FF]" },
      { title: "Visual Studio", Icon: DiVisualstudio, color: "text-[#5C2D91]/90" },
      { title: "Unity", Icon: FaUnity, color: "text-[#222c37]/90" },
      { title: "Arduino IDE", Icon: SiArduino, color: "text-[#00979D]" },
      { title: "Jupyter Notebook", Icon: SiJupyter, color: "text-[#F37626]" },
    ],
  },
  {
    category: "Libraries",
    items: [
      { title: "NumPy", Icon: SiNumpy, color: "text-[#4D77CF]" },
      { title: "Pandas", Icon: SiPandas, color: "text-[#150458]" },
      { title: "Matplotlib", Icon: TbChartHistogram, color: "text-[#11557C]" },
      { title: "Scikit-learn", Icon: SiScikitlearn, color: "text-[#F7931E]" },
      { title: "OpenCV", Icon: SiOpencv, color: "text-[#5C3EE8]" },
    ],
  },
];

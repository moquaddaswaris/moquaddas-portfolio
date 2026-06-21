import React from 'react';
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";

const StackBullet = ({techStack}) => {
  return (
    <div className="w-auto min-h-5 rounded-full bg-tertiary/80 px-3 py-1 flex justify-center items-center font-semibold text-[13px] border-primary/80 border cursor-pointer hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
      {techStack}
    </div>
  )
};

const ProjectCard = ({title,desc,image,stackKeys,demoLink,demoText,
  githubLink}) => {
  return (
    <div className="relative w-90 h-110 rounded-3xl overflow-hidden font-sans hover:-translate-y-7 hover:scale-110 hover:z-30 transform-gpu transition-all duration-500 border-primary shadow-lg shadow-primary/70">
        <img
            src={image}
            alt={title}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover z-0"
        />

        <div className="absolute inset-0 bg-black/50 z-10"></div>
        <div className="absolute top-4 left-5 z-20">
            <h2 className="text-tertiary text-3xl font-bold mb-3">{title}</h2>
            <p className="text-tertiary/80 text-[13px] pr-4">{desc}</p>

            <div className='flex justify-between'>
              <a href={demoLink} target='_blank' rel='noopener noreferrer' className='text-tertiary/60 cursor-pointer hover:text-tertiary transition-all duration-300 flex mt-4 gap-1 w-44 text-[14px] font-semibold items-center'>
                <div>{demoText}</div>
                <FaArrowUpRightFromSquare size={12}/>
              </a>
              <a href={githubLink} target='_blank' rel='noopener noreferrer' className='text-tertiary cursor-pointer mt-4 mr-7 hover:scale-120 transition-all duration-300'>
                <FaGithub size={22}/>
              </a>
            </div>
        </div>

        <div className="bullets absolute bottom-5 left-5 flex gap-2 flex-wrap z-20">
            {stackKeys?.map((tech) => (
              <StackBullet key={tech} techStack={tech} />
            ))}
        </div>
    </div>
  )
};

export default ProjectCard;
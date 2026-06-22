import React from 'react';
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";

const StackBullet = ({ techStack }) => {
  return (
    <div className="w-auto min-h-5 rounded-full bg-tertiary/80 lg:px-3 sm:px-6 lg:py-1 sm:py-2.5 flex justify-center items-center font-semibold lg:text-[13px] sm:text-[2rem] border-primary/80 border cursor-pointer hover:-translate-y-1 hover:shadow-xl active:-translate-y-1 active:shadow-xl transition-all duration-300">
      {techStack}
    </div>
  );
};

const ProjectCard = ({
  title,
  desc,
  image,
  stackKeys,
  demoLink,
  demoText,
  githubLink,
}) => {
  return (
    <div className="relative lg:w-90 sm:w-220 lg:h-110 sm:h-230 rounded-3xl overflow-hidden font-sans border-primary shadow-lg shadow-primary/70 hover:-translate-y-7 hover:scale-110 hover:z-30 active:-translate-y-7 active:scale-110 active:z-30 transform-gpu transition-all duration-500">
      <img
        src={image}
        alt={title}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      <div className="absolute inset-0 bg-black/50 z-10"></div>

      <div className="absolute top-4 left-5 z-20">
        <h2 className="text-tertiary lg:text-3xl sm:text-[3.8rem] font-bold sm:pt-5 sm:pl-5 lg:pl-0 lg:pt-0 lg:mb-3 sm:mb-5">
          {title}
        </h2>

        <p className="text-tertiary/80 lg:text-[13px] sm:text-4xl pr-4 sm:pl-5 lg:pl-0 sm:w-[92%] lg:w-fit">
          {desc}
        </p>

        <div className="flex justify-between lg:w-85 sm:w-215">
          <a
            href={demoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-tertiary cursor-pointer hover:text-blue-500 active:text-blue-500 transition-all duration-300 flex mt-4 sm:ml-5 lg:ml-0 lg:gap-1 sm:gap-2  font-semibold items-center"
          >
            <div className="lg:text-[14px] sm:text-4xl">{demoText}</div>

            <FaArrowUpRightFromSquare
              size={12}
              className="sm:hidden lg:flex"/>
            <FaArrowUpRightFromSquare
              size={30}
              className="lg:hidden sm:flex"/>
          </a>

          <a
            href={githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-tertiary cursor-pointer lg:mt-4 lg:mr-7 sm:mr-18 sm:mt-10 hover:scale-120 active:scale-120 transition-all duration-300"
          >
            <FaGithub size={22} className="sm:hidden lg:flex" />
            <FaGithub size={60} className="lg:hidden sm:flex" />
          </a>
        </div>
      </div>

      <div className="bullets absolute lg:bottom-5 sm:bottom-7 left-5 flex lg:gap-2 sm:gap-5 flex-wrap z-20">
        {stackKeys?.map((tech) => (
          <StackBullet key={tech} techStack={tech} />
        ))}
      </div>
    </div>
  );
};

export default ProjectCard;
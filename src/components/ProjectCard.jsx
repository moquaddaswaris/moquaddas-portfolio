import React, { memo } from "react";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";

const LIFT_TRANSITION =
  "transition-all duration-300 hover:-translate-y-1 active:-translate-y-1 hover:shadow-xl active:shadow-xl";

const StackBullet = memo(function StackBullet({ techStack }) {
  return (
    <div
      className={`w-auto min-h-5 rounded-full bg-tertiary/80 lg:px-3 px-6 lg:py-1 py-2.5 flex justify-center items-center font-semibold lg:text-[13px] sm:text-[2rem] border-primary/80 border cursor-pointer ${LIFT_TRANSITION}`}
    >
      {techStack}
    </div>
  );
});

const ProjectCard = ({
  title,
  desc,
  image,
  stackKeys = [],
  demoLink,
  demoText,
  githubLink,
}) => {
  return (
    <div className="relative lg:w-90 w-full mx-10 lg:mx-0 lg:h-110 h-240 rounded-3xl overflow-hidden font-sans border-primary shadow-lg shadow-black/60 hover:-translate-y-3 hover:scale-102 hover:z-30 active:-translate-y-3 active:scale-102 active:z-30 transform-gpu transition-all duration-500">
      <img
        src={image}
        alt={title}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      <div className="absolute inset-0 bg-black/50 z-10" aria-hidden="true" />

      <div className="absolute top-4 left-5 z-20">
        <h2 className="text-tertiary lg:text-3xl sm:text-[3.8rem] font-bold sm:pt-5 px-5 lg:pl-0 lg:pt-0 lg:mb-3 sm:mb-5">
          {title}
        </h2>

        <p className="text-tertiary/80 lg:text-[15px] text-4xl pr-4 pl-5 lg:pl-0 sm:w-[92%] lg:w-fit">
          {desc}
        </p>

        <div className="flex justify-between lg:w-85 sm:w-215">
          <a
            href={demoLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${demoText} for ${title}`}
            className="text-tertiary cursor-pointer hover:text-blue-500 active:text-blue-500 transition-all duration-300 flex mt-4 ml-5 lg:ml-0 lg:gap-1 sm:gap-2 font-semibold items-center"
          >
            <span className="lg:text-[14px] sm:text-4xl">{demoText}</span>

            {/* One icon, sized responsively via width/height classes
               instead of rendering two icons and toggling visibility. */}
            <FaArrowUpRightFromSquare
              className="w-7.5 h-7.5 lg:w-3 lg:h-3"
              aria-hidden="true"
            />
          </a>

          <a
            href={githubLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View source for ${title} on GitHub`}
            className="text-tertiary cursor-pointer lg:mt-4 lg:mr-7 sm:mr-18 sm:mt-10 hover:scale-120 active:scale-120 transition-all duration-300"
          >
            <FaGithub
              className="w-[60px] h-[60px] lg:w-[22px] lg:h-[22px]"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>

      <div className="bullets absolute lg:bottom-5 bottom-10 left-5 flex lg:gap-2 sm:gap-5 flex-wrap z-20">
        {stackKeys.map((tech) => (
          <StackBullet key={tech} techStack={tech} />
        ))}
      </div>
    </div>
  );
};

export default memo(ProjectCard);
import { memo, useState } from "react";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";
import { DEFAULT_PROJECT_IMAGE } from "../data/projects";

const LIFT_TRANSITION =
  "transition-all duration-300 hover:-translate-y-1 active:-translate-y-1 hover:shadow-xl active:shadow-xl";

const StackBullet = memo(function StackBullet({ techStack }) {
  return (
    <div
      className={`w-auto min-h-5 rounded-full bg-tertiary/90 text-dark lg:px-3 px-6 lg:py-1 py-2.5 flex justify-center items-center font-semibold lg:text-[13px] sm:text-[2rem] border-espresso/40 border cursor-default ${LIFT_TRANSITION}`}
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
  const resolvedImage = image || DEFAULT_PROJECT_IMAGE;
  const [failedSrc, setFailedSrc] = useState(null);
  const imgSrc =
    failedSrc === resolvedImage ? DEFAULT_PROJECT_IMAGE : resolvedImage;

  return (
    <div className="relative flex flex-col justify-between lg:w-90 w-[90%] mx-auto lg:mx-0 min-h-240 lg:min-h-115 h-full rounded-3xl overflow-hidden font-sans border-primary shadow-lg shadow-black/60 hover:-translate-y-3 hover:scale-102 hover:z-30 active:-translate-y-3 active:scale-102 active:z-30 transform-gpu transition-all duration-500 p-7 sm:p-10 lg:p-5 gap-8 lg:gap-5">
      <img
        src={imgSrc}
        alt={title}
        loading="lazy"
        decoding="async"
        onError={() => {
          if (imgSrc !== DEFAULT_PROJECT_IMAGE) {
            setFailedSrc(resolvedImage);
          }
        }}
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      <div className="absolute inset-0 bg-black/65 z-10" aria-hidden="true" />

      <div className="relative z-20">
        <h3 className="text-tertiary lg:text-[1.75rem] sm:text-[3.8rem] leading-tight font-bold lg:mb-3 sm:mb-5">
          {title}
        </h3>

        <p className="text-tertiary/85 lg:text-[14.5px] text-4xl leading-tight lg:leading-snug">
          {desc}
        </p>

        <div className="flex justify-between items-center w-full mt-6 lg:mt-4">
          {demoLink ? (
            <a
              href={demoLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${demoText} for ${title}`}
              className="text-tertiary cursor-pointer hover:text-blue-500 active:text-blue-500 transition-all duration-300 flex lg:gap-1.5 sm:gap-2 font-semibold items-center"
            >
              <span className="lg:text-[14px] sm:text-4xl">{demoText}</span>
              <FaArrowUpRightFromSquare
                className="w-7.5 h-7.5 lg:w-3 lg:h-3"
                aria-hidden="true"
              />
            </a>
          ) : (
            <span />
          )}

          {githubLink && (
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View source for ${title} on GitHub`}
              className="text-tertiary cursor-pointer hover:scale-120 active:scale-120 transition-all duration-300"
            >
              <FaGithub
                className="w-[60px] h-[60px] lg:w-[22px] lg:h-[22px]"
                aria-hidden="true"
              />
            </a>
          )}
        </div>
      </div>

      <div className="bullets relative z-20 flex lg:gap-2 sm:gap-4 gap-3 flex-wrap">
        {stackKeys.map((tech) => (
          <StackBullet key={tech} techStack={tech} />
        ))}
      </div>
    </div>
  );
};

export default memo(ProjectCard);

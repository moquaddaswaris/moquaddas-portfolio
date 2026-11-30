import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { SITE_INFO, SOCIAL_LINKS } from "../data/navigation";

const Footer = () => {
  return (
    <footer className="lg:border-foreground/20 sm:border-foreground/90 lg:py-8 sm:py-12 flex flex-col">
      <div className="w-[95%] h-px bg-foreground/20 mb-6 mx-auto"></div>
      <div className="max-w-6xl mx-auto px-6 lg:flex gap-130">
        <div className="flex items-center gap-1">
          <span className="lg:text-[18px] text-[35px] text-foreground pt-px">
            ©
          </span>
          <p className="lg:text-sm text-[25px] text-foreground/70 font-sans">
            2026 {SITE_INFO.fullName}. All Rights Reserved.
          </p>
        </div>

        <div className="flex items-center justify-center lg:gap-5 sm:gap-10 sm:mt-5 lg:mt-0">
          <span className="h-full w-auto font-logo lg:text-xl text-5xl font-bold cursor-pointer transition-all duration-400 hover:text-blue-600 active:text-blue-600">
            {SITE_INFO.brand}
          </span>
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-foreground/60 hover:text-foreground active:text-foreground transition-colors duration-300"
          >
            <FaGithub size={20} className="sm:hidden lg:flex" />
            <FaGithub size={46} className="lg:hidden sm:flex" />
          </a>

          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-foreground/60 hover:text-[#0A66C2] active:text-[#0A66C2] transition-colors duration-300"
          >
            <FaLinkedin size={20} className="sm:hidden lg:flex" />
            <FaLinkedin size={46} className="lg:hidden sm:flex" />
          </a>

          <a
            href={SOCIAL_LINKS.emailCompose}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Email"
            className="text-foreground/60 hover:text-red-400 active:text-red-400 transition-colors duration-300"
          >
            <FaEnvelope size={20} className="sm:hidden lg:flex" />
            <FaEnvelope size={46} className="lg:hidden sm:flex" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

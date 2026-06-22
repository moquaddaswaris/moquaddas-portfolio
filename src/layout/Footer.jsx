import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="border-t lg:border-foreground/20 sm:border-foreground/90 lg:py-5 sm:py-12 flex">
      <div className="max-w-6xl mx-auto px-6 lg:flex gap-130">
        <div className="flex items-center gap-1">
          <span className="lg:text-[18px] sm:text-4xl text-foreground pt-px">©</span>
          <p className="lg:text-sm sm:text-2xl text-foreground/70 font-sans">2026 Moquaddas Tanweer Waris. All Rights Reserved.</p>
        </div>

        <div className="flex items-center justify-center lg:gap-5 sm:gap-10 sm:mt-5 lg:mt-0">
          <span className="h-full w-auto font-logo lg:text-xl sm:text-4xl font-bold cursor-pointer transition-all duration-400 hover:text-blue-600 active:text-blue-600">
              Waris.
          </span>
          <a
            href="https://github.com/moquaddas-waris718"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground/60 hover:text-foreground active:text-foreground transition-colors duration-300"
          >
            <FaGithub size={20} className="sm:hidden lg:flex" />
            <FaGithub size={45} className="lg:hidden sm:flex" />
          </a>

          <a
            href="https://linkedin.com/in/moquaddas-waris"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground/60 hover:text-[#0A66C2] active:text-[#0A66C2] transition-colors duration-300"
          >
            <FaLinkedin size={20} className="sm:hidden lg:flex" />
            <FaLinkedin size={45} className="lg:hidden sm:flex" />
          </a>

          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=24cd3026@rgipt.ac.in"
            className="text-foreground/60 hover:text-red-400 active:text-red-400 transition-colors duration-300"
          >
            <FaEnvelope size={20} className="sm:hidden lg:flex" />
            <FaEnvelope size={45} className="lg:hidden sm:flex" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
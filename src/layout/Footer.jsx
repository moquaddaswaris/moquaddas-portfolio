import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="border-t border-foreground/20 py-5">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-1">
          <span className="text-[18px] text-foreground pt-1">©</span>
          <p className="text-sm text-foreground/70 font-sans">2026 Moquaddas Tanweer Waris. All Rights Reserved.</p>
        </div>

        <div className="flex items-center gap-5">
          <span className="h-full w-auto font-logo text-xl font-bold cursor-pointer transition-all duration-400 hover:text-blue-600">
              Waris.
          </span>
          <a
            href="https://github.com/moquaddas-waris718"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground/60 hover:text-foreground transition-colors duration-300"
          >
            <FaGithub size={20} />
          </a>

          <a
            href="https://linkedin.com/in/moquaddas-waris"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground/60 hover:text-[#0A66C2] transition-colors duration-300"
          >
            <FaLinkedin size={20} />
          </a>

          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=24cd3026@rgipt.ac.in"
            className="text-foreground/60 hover:text-red-500 transition-colors duration-300"
          >
            <FaEnvelope size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
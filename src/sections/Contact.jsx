import { useState } from "react";
import { FaLinkedin, FaInstagram } from "react-icons/fa";
import { IoIosMailOpen } from "react-icons/io";
import { FaSquarePhone } from "react-icons/fa6";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import ThankyouPanel from "../components/ThankyouPanel";
import { SITE_INFO, SOCIAL_LINKS } from "../data/navigation";

const CONTACT_CHANNELS = [
  {
    label: "LinkedIn",
    value: "/moquaddaswaris",
    href: SOCIAL_LINKS.linkedin,
    Icon: FaLinkedin,
    iconColor: "text-[#0A66C2]",
    external: true,
  },
  {
    label: "Email",
    value: SITE_INFO.email,
    href: SOCIAL_LINKS.mailto,
    Icon: IoIosMailOpen,
    iconColor: "text-[#EA4335]",
    external: false,
  },
  {
    label: "Instagram",
    value: "moquaddaswaris",
    href: SOCIAL_LINKS.instagram,
    Icon: FaInstagram,
    iconColor: "text-pink-600",
    external: true,
  },
  {
    label: "Phone",
    value: SITE_INFO.phone,
    href: SITE_INFO.phoneHref,
    Icon: FaSquarePhone,
    iconColor: "text-green-700",
    external: false,
  },
];

const INITIAL_FORM_STATE = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

const channelsContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const channelItem = {
  hidden: { opacity: 0, y: 25 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setIsSubmitted(true);
      setFormData(INITIAL_FORM_STATE);
    } catch (error) {
      console.error(error);
      alert("Failed to send message.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="overflow-x-clip">
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-[90%] h-px bg-foreground/20 mb-7 mx-auto origin-center"
      ></motion.div>

      <div className="min-h-screen lg:flex-row sm:flex-col sm:flex gap-30 lg:justify-center sm:justify-start items-center">
        <div className="left-part w-[90%] sm:max-w-220 lg:w-[36vw]">
          <div className="lg:pb-30 sm:pb-30 pt-10">
            <h2 className="lg:text-[40px] text-[85px] font-semibold lg:pb-1 flex lg:gap-2 sm:gap-4">
              <motion.span
                initial={{ x: -80, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="text-primary/90 block"
              >
                Contact
              </motion.span>
              <motion.span
                initial={{ x: 80, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-foreground/70 block"
              >
                Me
              </motion.span>
            </h2>
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
              className="font-sans lg:text-xl sm:text-[2.5rem] leading-none"
            >
              I'm always open to discussing new projects, internship
              opportunities, and collaborations. Feel free to connect through
              any of the channels below.
            </motion.p>
          </div>

          <motion.div
            variants={channelsContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="handles flex flex-wrap lg:gap-5 sm:gap-x-15 sm:gap-y-10"
          >
            {CONTACT_CHANNELS.map(
              ({ label, value, href, Icon, iconColor, external }) => (
                <motion.a
                  key={label}
                  variants={channelItem}
                  href={href}
                  {...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="flex lg:w-55 sm:w-95 sm:h-35 lg:h-full rounded-2xl transition-all duration-300 hover:-translate-y-1 active:-translate-y-1 active:scale-95 active:border-primary/90 active:shadow-lg active:bg-surface/65 border-transparent hover:shadow-lg hover:bg-surface/65 hover:border-espresso/20 hover:border"
                >
                  <div className="flex font-sans gap-2 justify-center items-center p-2">
                    <Icon
                      className={`${iconColor} lg:flex sm:hidden`}
                      size={45}
                    />
                    <Icon
                      className={`${iconColor} sm:flex lg:hidden`}
                      size={85}
                    />
                    <div>
                      <h3 className="font-bold sm:text-5xl lg:text-base">
                        {label}
                      </h3>
                      <div className="lg:text-[15px] sm:text-3xl text-foreground/80">
                        {value}
                      </div>
                    </div>
                  </div>
                </motion.a>
              )
            )}
          </motion.div>
        </div>

        {isSubmitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
          >
            <ThankyouPanel />
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="w-full lg:w-auto flex justify-center"
          >
            <form
              onSubmit={handleSubmit}
              className="pl-9 pt-10 pb-7 bg-espresso text-tertiary shadow-xl lg:rounded-3xl hover:shadow-2xl active:shadow-2xl hover:-translate-y-1 active:-translate-y-1 transition-all duration-300 lg:h-full lg:w-[40vw] sm:h-[55vh] sm:w-[85vw] sm:rounded-4xl sm:mb-15 lg:mb-0"
            >
            <div className="lg:text-[45px] sm:text-[80px] font-semibold font-sans gap-2">
              Get in touch.
            </div>
            <div className="lg:py-2 sm:py-5 flex flex-col sm:gap-2 lg:gap-0">
              <label
                htmlFor="contact-name"
                className="font-sans sm:text-4xl lg:text-base sm:ml-2 lg:m-0"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-[90%] lg:h-9 sm:h-20 sm:rounded-4xl lg:rounded-xl bg-tertiary cursor-pointer text-dark outline-none lg:pl-2 sm:pl-4 lg:text-base sm:text-4xl"
              />
            </div>
            <div className="lg:py-2 sm:py-5 flex flex-col sm:gap-2 lg:gap-0">
              <label
                htmlFor="contact-email"
                className="font-sans sm:text-4xl lg:text-base sm:ml-2 lg:m-0"
              >
                Email Address
              </label>
              <input
                id="contact-email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                type="email"
                required
                className="w-[90%] lg:h-9 sm:h-20 sm:rounded-4xl lg:rounded-xl bg-tertiary cursor-pointer text-dark outline-none lg:pl-2 sm:pl-4 lg:text-base sm:text-4xl"
              />
            </div>
            <div className="lg:py-2 sm:py-5 flex flex-col sm:gap-2 lg:gap-0">
              <label
                htmlFor="contact-phone"
                className="font-sans sm:text-4xl lg:text-base sm:ml-2 lg:m-0"
              >
                Phone Number
              </label>
              <input
                id="contact-phone"
                name="phone"
                value={formData.phone}
                type="tel"
                onChange={handleChange}
                required
                className="w-[90%] lg:h-9 sm:h-20 sm:rounded-4xl lg:rounded-xl bg-tertiary cursor-pointer text-dark outline-none lg:pl-2 sm:pl-4 lg:text-base sm:text-4xl"
              />
            </div>
            <div className="lg:py-2 sm:py-5 pb-3 flex flex-col sm:gap-2 lg:gap-0">
              <label
                htmlFor="contact-message"
                className="font-sans sm:text-4xl lg:text-base sm:ml-2 lg:ml-0"
              >
                Your Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e);
                  }
                }}
                className="w-[90%] lg:h-25 sm:h-60 lg:rounded-xl sm:rounded-4xl bg-tertiary cursor-pointer text-dark outline-none lg:pl-2 sm:pl-4 lg:text-base sm:text-4xl lg:pt-1 sm:pt-3"
              ></textarea>
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="group relative overflow-hidden lg:rounded-3xl font-semibold font-sans! lg:px-5 lg:py-3 bg-tertiary text-dark hover:opacity-85 active:opacity-90 transition-all duration-300 hover:-translate-y-0.5 active:-translate-y-0.5 active:scale-95 cursor-pointer sm:px-12 sm:py-8 sm:rounded-full sm:text-4xl lg:text-[18px]"
            >
              <span className="relative z-10">Submit</span>
              <span className="absolute top-0 -left-full h-full w-1/3 -skew-x-12 bg-espresso/20 blur-sm transition-all duration-700 group-hover:left-[140%] group-active:left-[140%]" />
            </button>
            </form>
          </motion.div>
        )}
      </div>

      {isLoading && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-tertiary lg:rounded-2xl sm:rounded-4xl lg:px-8 sm:px-25 lg:py-6 sm:py-26 shadow-xl flex flex-col items-center gap-4">
            <div className="lg:w-10 lg:h-10 sm:h-20 sm:w-20 lg:border-4 sm:border-8 border-dark border-t-transparent rounded-full animate-spin"></div>
            <p className="text-dark font-semibold sm:text-5xl lg:text-base lg:pt-2 sm:pt-7">
              Sending your message...
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Contact;

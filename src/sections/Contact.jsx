import React from 'react';
import { useEffect, useState } from "react";
import Button from "../components/Button";
import {
FaEnvelope,
FaGithub,
FaLinkedin,
FaMapMarkerAlt,
FaInstagram,
FaWhatsapp,
FaPhone
} from "react-icons/fa";
import { IoIosMailOpen } from "react-icons/io";
import { FaSquarePhone } from "react-icons/fa6";
import emailjs from "@emailjs/browser";
import ThankyouPanel from '../components/ThankyouPanel';
import { motion } from "framer-motion";


const Contact = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    });

    const handleChange = (e) => {
    setFormData({
        ...formData,
        [e.target.name]: e.target.value,
    });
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
        // alert("Message sent successfully!");

        setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
        });
    } catch (error) {
        console.error(error);
        alert("Failed to send message.");
    } finally{
        setIsLoading(false);
    }
    };

  return (
    <section id='contact'>
            <div className="w-[90%] h-px bg-foreground/20 mb-7 mx-auto"></div>
            <div className="min-h-screen lg:flex-row sm:flex-col sm:flex gap-30 lg:justify-center sm:justify-start items-center">

                <div className="left-part lg:w-[36vw] sm:w-220">
                    <motion.div
                        initial={{ y: 40, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.9,
                            type: "spring",
                        }}
                        className="lg:pb-30 sm:pb-60 pt-10"
                        >
                        <div className="lg:text-[40px] sm:text-[90px] font-semibold lg:pb-1 flex lg:gap-2 sm:gap-4">
                            <h1 className='text-primary/90'>Contact</h1>
                            <h1 className='text-foreground/70'>Me</h1>
                        </div>
                        <p className='font-sans lg:text-xl sm:text-[2.5rem] leading-none'>I'm always open to discussing new projects,
                            internship opportunities, and collaborations.
                            Feel free to connect through any of the channels below.</p>
                    </motion.div>

                    <div className="handles flex flex-wrap lg:gap-5 sm:gap-x-15 sm:gap-y-10">
                        <a href='https://www.linkedin.com/in/moquaddas-waris/' className="flex lg:w-55 sm:w-95 sm:h-35 lg:h-full rounded-2xl transition-all duration-300 hover:-translate-y-1 active:-translate-y-4 active:border-primary/90 active:shadow-lg border-transparent hover:shadow-lg hover:border-foreground/10 hover:border" target='_blank' rel="noopener noreferrer">
                            <div className='flex font-sans gap-2 justify-center items-center p-2'>
                                <FaLinkedin className="text-[#0A66C2] lg:flex sm:hidden" size={45}/>
                                <FaLinkedin className="text-[#0A66C2] sm:flex lg:hidden" size={85}/>
                                <div>
                                    <h1 className='font-bold sm:text-5xl lg:text-base'>LinkedIn</h1>
                                    <div className='lg:text-[15px] sm:text-3xl text-foreground/80'>/moquaddas-waris</div>
                                </div>
                            </div>
                        </a>
                        <a href='' className="flex lg:w-55 sm:w-95 sm:h-35 lg:h-full rounded-2xl transition-all duration-300 hover:-translate-y-1 active:-translate-y-4 active:border-primary/90 active:shadow-lg hover:shadow-lg hover:border-foreground/10 border-transparent hover:border" target='_blank' rel="noopener noreferrer">
                            <div className='flex font-sans gap-2 justify-center items-center p-2'>
                                <IoIosMailOpen className="text-[#EA4335] lg:flex sm:hidden" size={45}/>
                                <IoIosMailOpen className="text-[#EA4335] sm:flex lg:hidden" size={85}/>
                                <div>
                                    <h1 className='font-bold sm:text-5xl lg:text-base'>Email</h1>
                                    <div className='lg:text-[15px] sm:text-3xl text-foreground/80'>24cd3026@rgipt.ac.in</div>
                                </div>
                            </div>
                        </a>
                        <a href='https://www.instagram.com/moquaddas_waris.exe/' target='_blank' rel="noopener noreferrer" className="flex lg:w-55 sm:w-95 sm:h-35 lg:h-full rounded-2xl transition-all duration-300 hover:-translate-y-1 active:-translate-y-4 active:border-primary/90 active:shadow-lg hover:border-foreground/10 border-transparent hover:border hover:shadow-lg">
                            <div className='flex font-sans gap-2 justify-center items-center p-2'>
                                <FaInstagram className='text-pink-600 lg:flex sm:hidden'  size={45}/>
                                <FaInstagram className='text-pink-600 sm:flex lg:hidden'  size={85}/>
                                <div>
                                    <h1 className='font-bold sm:text-5xl lg:text-base'>Instagram</h1>
                                    <div className='lg:text-[15px] sm:text-3xl text-foreground/80'>moquaddas_waris.exe</div>
                                </div>
                            </div>
                        </a>
                        <a href='tel:+919798966505 ' target='_blank' rel="noopener noreferrer" className="flex lg:w-55 sm:w-95 sm:h-35 lg:h-full rounded-2xl transition-all duration-300 hover:-translate-y-1 active:-translate-y-4 active:border-primary/90 active:shadow-lg hover:border-foreground/10 hover:border border-transparent hover:shadow-lg">
                            <div className='flex font-sans gap-2 justify-center items-center p-2'>
                                <FaSquarePhone className="text-green-700 lg:flex sm:hidden" size={45}/>
                                <FaSquarePhone className="text-green-700 sm:flex lg:hidden" size={85}/>
                                <div>
                                    <h1 className='font-bold sm:text-5xl lg:text-base '>Phone</h1>
                                    <div className='lg:text-[15px] sm:text-3xl text-foreground/80'>+91-9798966505</div>
                                </div>
                            </div>
                        </a>
                    </div>
                </div>
                
                {isSubmitted?<ThankyouPanel/>:<form onSubmit={handleSubmit} className="pl-9 pt-10 pb-7 bg-foreground/90 text-tertiary lg:rounded-3xl hover:shadow-lg hover:-translate-y-1 active:-translate-y-4 transition-all duration-300 lg:h-full lg:w-[40vw] sm:h-[55vh] sm:w-[85vw] sm:rounded-4xl sm:mb-15 lg:mb-0">
                    <div className="lg:text-[45px] sm:text-[80px] font-semibold font-sans gap-2">Get in touch.</div>
                    <div className='lg:py-2 sm:py-5 flex flex-col sm:gap-2 lg:gap-0'>
                        <label className='font-sans sm:text-4xl lg:text-base sm:ml-2 lg:m-0'>Your Name</label>
                        <input name='name' value={formData.name} onChange={handleChange} required className='w-[90%] lg:h-9 sm:h-20 sm:rounded-4xl lg:rounded-xl bg-tertiary cursor-pointer text-foreground outline-none lg:pl-2 sm:pl-4 lg:text-base sm:text-4xl'></input>
                    </div>
                    <div className='lg:py-2 sm:py-5 flex flex-col sm:gap-2 lg:gap-0'>
                        <label className='font-sans sm:text-4xl lg:text-base sm:ml-2 lg:m-0'>Email Address</label>
                        <input name='email' value={formData.email} onChange={handleChange} type='email' required className='w-[90%] lg:h-9 sm:h-20 sm:rounded-4xl lg:rounded-xl bg-tertiary cursor-pointer text-foreground outline-none lg:pl-2 sm:pl-4 lg:text-base sm:text-4xl' ></input>
                    </div>
                    <div className='lg:py-2 sm:py-5 flex flex-col sm:gap-2 lg:gap-0'>
                        <label className='font-sans sm:text-4xl lg:text-base sm:ml-2 lg:m-0'>Phone Number</label>
                        <input name='phone' value={formData.phone} type='tel' onChange={handleChange} required className='w-[90%] lg:h-9 sm:h-20 sm:rounded-4xl lg:rounded-xl bg-tertiary cursor-pointer text-foreground outline-none lg:pl-2 sm:pl-4 lg:text-base sm:text-4xl'></input>
                    </div>
                    <div className='lg:py-2 sm:py-5 pb-3 flex flex-col sm:gap-2 lg:gap-0'>
                        <label className='font-sans sm:text-4xl lg:text-base sm:ml-2 lg:ml-0'>Your Message</label>
                        <textarea name='message' value={formData.message} onChange={handleChange} required 
                                                onKeyDown={(e) => {
                            if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            handleSubmit(e);
                            }
                        }}
                        className='w-[90%] lg:h-25 sm:h-60 lg:rounded-xl sm:rounded-4xl bg-tertiary cursor-pointer text-foreground outline-none lg:pl-2 sm:pl-4 lg:text-base sm:text-4xl lg:pt-1 sm:pt-3'></textarea>
                    </div>
                    <button type='submit' disabled={isLoading} className="lg:rounded-3xl font-semibold font-sans! lg:px-5 lg:py-3 bg-buttons text-background hover:opacity-60 active:opacity-80 transition-all duration-300 hover:-translate-y-0.5 active:scale-95 cursor-pointer sm:px-12 sm:py-8 sm:rounded-full sm:text-4xl lg:text-[18px]">
                        Submit
                    </button>
                </form>}

            </div>
            {isLoading && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
                    <div className="bg-tertiary lg:rounded-2xl sm:rounded-4xl lg:px-8 sm:px-25 lg:py-6 sm:py-26 shadow-xl flex flex-col items-center gap-4">
                        <div className="lg:w-10 lg:h-10 sm:h-20 sm:w-20 lg:border-4 sm:border-8 border-black border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-foreground font-semibold sm:text-5xl lg:text-base lg:pt-2 sm:pt-7">
                            Sending your message...
                        </p>
                    </div>
                </div>
                )}
        </section>
  )
};

export default Contact;
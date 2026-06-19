    import React from 'react';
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



    const Contact = () => {
    return (
        <section id='contact'>
            <div className="min-h-screen flex gap-30 justify-center items-center">

                <div className="left-part w-[36vw]">
                    <div className="pb-30 pt-10">
                        <div className="text-[40px] font-semibold pb-1">Contact Me</div>
                        <p className='font-sans'>I'm always open to discussing new projects,
                            internship opportunities, and collaborations.
                            Feel free to connect through any of the channels below.</p>
                    </div>

                    <div className="handles flex flex-wrap gap-5">
                        <a href='https://www.linkedin.com/in/moquaddas-waris/' className="flex w-55 rounded-2xl transition-all duration-300 hover:-translate-y-1 border-transparent hover:shadow-lg hover:border-foreground/10 hover:border" target='_blank' rel="noopener noreferrer">
                            <div className='flex font-sans gap-2 justify-center items-center p-2'>
                                <FaLinkedin className="text-[#0A66C2]" size={"45px"}/>
                                <div>
                                    <h1 className='font-bold '>LinkedIn</h1>
                                    <div className='text-[15px] text-foreground/80'>/moquaddas-waris</div>
                                </div>
                            </div>
                        </a>
                        <a href='' className="flex w-55 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-foreground/10 border-transparent hover:border" target='_blank' rel="noopener noreferrer">
                            <div className='flex font-sans gap-2 justify-center items-center p-2'>
                                <IoIosMailOpen className="text-[#EA4335]" size={"45px"}/>
                                <div>
                                    <h1 className='font-bold '>Email</h1>
                                    <div className='text-[15px] text-foreground/80'>24cd3026@rgipt.ac.in</div>
                                </div>
                            </div>
                        </a>
                        <a href='https://www.instagram.com/moquaddas_waris.exe/' target='_blank' rel="noopener noreferrer" className="flex w-55 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-foreground/10 border-transparent hover:border hover:shadow-lg">
                            <div className='flex font-sans gap-2 justify-center items-center p-2'>
                                <FaInstagram className='text-pink-600'  size={"45px"}/>
                                <div>
                                    <h1 className='font-bold '>Instagram</h1>
                                    <div className='text-[15px] text-foreground/80'>moquaddas_waris.exe</div>
                                </div>
                            </div>
                        </a>
                        <a href='tel:+919798966505 ' target='_blank' rel="noopener noreferrer" className="flex w-55 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-foreground/10 hover:border border-transparent hover:shadow-lg">
                            <div className='flex font-sans gap-2 justify-center items-center p-2'>
                                <FaSquarePhone className="text-green-700" size={"45px"}/>
                                <div>
                                    <h1 className='font-bold '>Phone</h1>
                                    <div className='text-[15px] text-foreground/80'>+91-9798966505</div>
                                </div>
                            </div>
                        </a>
                    </div>
                </div>
                


                <div className="pl-9 pt-10 pb-7 bg-foreground/90 text-tertiary rounded-3xl h-full w-[40vw] hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                    <div className="text-[45px] font-semibold font-sans gap-2">Get in touch.</div>
                    <div className='py-2'>
                        <label className='font-sans'>Your Name</label>
                        <input className='w-[90%] h-9 rounded-xl bg-tertiary cursor-pointer text-foreground outline-none pl-2' type='text'></input>
                    </div>
                    <div className='py-2'>
                        <label className='font-sans'>Email Address</label>
                        <input className='w-[90%] h-9 rounded-xl bg-tertiary cursor-pointer text-foreground outline-none pl-2' type='text'></input>
                    </div>
                    <div className='py-2'>
                        <label className='font-sans'>Phone Number</label>
                        <input className='w-[90%] h-9 rounded-xl bg-tertiary cursor-pointer text-foreground outline-none pl-2' type='text'></input>
                    </div>
                    <div className='py-2 pb-3'>
                        <label className='font-sans'>Your Message</label>
                        <textarea className='w-[90%] h-25 rounded-xl bg-tertiary cursor-pointer text-foreground outline-none pl-2 pt-1'></textarea>
                    </div>
                    <Button variant='primary' size='md'>Submit</Button>
                </div>

            </div>
        </section>
    )
    }

    export default Contact;
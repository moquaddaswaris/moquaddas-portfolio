import React from 'react';
import CodeCard from '../components/CodeCard';

const About = () => {
  return (
    <section id='about' className='min-h-screen flex sm:flex sm:flex-col lg:flex-row gap-15 px-10 lg:justify-center lg:items-center'>
      <div className="about h-auto w-250 lg:px-0 sm:px-5 sm:pb-10">
        <div className='lg:flex gap-2 lg:text-6xl sm:text-9xl lg:pb-4 font-heading sm:pb-15'>
          <h1 className=' text-primary'>Get to</h1>
          <h1 className=' text-foreground/80'>Know Me</h1>
        </div>
        <div className="para flex flex-col gap-6 leading-relaxed font-sans sm:text-[2.5rem] lg:text-[18px]">
          <p>
            I'm Moquaddas Tanweer Waris, a B.Tech undergraduate in Computer Science & Design Engineering (2028) at RGIPT. Passionate about full-stack development and machine learning, I enjoy turning ideas into interactive and user-friendly applications.
          </p>
          <p>
            My journey began with C and C++, and has expanded into JavaScript, Python, the MERN stack, and modern web technologies. Alongside development, I'm actively strengthening my understanding of Data Structures & Algorithms and exploring the fields of Machine Learning and Data Science.
          </p>
          <p>
            When I'm not coding, you'll usually find me learning new technologies, working on personal projects, or experimenting with innovative ideas that challenge my skills and creativity.
          </p>
        </div>
      </div>
      
      <div className='flex flex-col lg:gap-5 sm:gap-20 sm:pt-10 lg:pt-0'>

      <CodeCard title={"~/education"} code={
      `Institution : RGIPT - An Institue of National
              Importance.
Degree      : B.Tech in Computer Science
              and Design Engineering
Duration    : 2024 - 2028`}/>

      <CodeCard title={"~/interests"} code={`> Data Science
> Web Development
> Machine Learning
> Open Source
> UI/UX Design`}/>

      </div>
    </section>
  )
}

export default About

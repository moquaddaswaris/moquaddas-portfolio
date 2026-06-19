import React from 'react';
import CodeCard from '../components/CodeCard';

const About = () => {
  return (
    <section id='about' className='scroll-mt-15 min-h-screen flex gap-15 justify-center items-start pt-10'>
      <div className="about h-[80vh] w-[50vw]">
        <h1 className='text-6xl pb-4 font-heading'>Who I Am</h1>
        <div className="para flex flex-col gap-6 leading-relaxed font-sans">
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
      
      <div className='flex flex-col gap-5'>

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

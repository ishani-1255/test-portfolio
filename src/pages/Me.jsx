import React from 'react';
// --- 1. IMPORT THE HOOK ---
import { useInView } from 'react-intersection-observer';

import ExperienceItem from '../components/ExperienceItem';
import ExpertiseCard from '../components/ExpertiseCard';

// Data for the page (Original)
const experiences = [
  {
    title: 'Backend Engineer',
    company: 'Eduport',
    date: '2024 - Present',
    details: [
      'Architected and implemented scalable backend systems for educational platforms',
      'Optimized database performance and query efficiency',
      'Developed RESTful APIs for internal and external services',
      'Created CI/CD pipelines for automated testing and deployment'
    ],
    tags: ['Django', 'Python', 'PostgreSQL', 'Docker', 'AWS']
  },
  {
    title: 'Founder',
    company: 'Lamsta',
    date: '2022 - Present',
    details: [
      'Developed and maintained backend services',
      'Implemented authentication and authorization systems',
      'Collaborated with cross-functional teams',
      'Improved system reliability and performance'
    ],
    tags: ['Product Planning', 'Team Management', 'Backend Development', 'DevOps']
  }
];

const expertise = [
  {
    title: 'Backend',
    skills: ['Django', 'Python', 'Go', 'REST APIs']
  },
  {
    title: 'Databases',
    skills: ['PostgreSQL', 'Redis']
  },
  {
    title: 'DevOps',
    skills: ['Docker', 'AWS', 'CI/CD', 'GitHub Actions']
  },
  {
    title: 'Tools',
    skills: ['Git', 'Linux', 'Nginx', 'Notion']
  }
];

const philosophyPoints = [
  'Prioritizing scalability and performance from the ground up',
  'Writing self-documenting code with comprehensive tests',
  'Embracing continuous learning and staying updated with best practices',
  'Collaborating effectively with cross-functional teams'
];

const AnimateOnScroll = ({ children, delay = 0, as = 'div' }) => { 
  const { ref, inView } = useInView({
    triggerOnce: true, 
    threshold: 0.1,    
  });

  const Tag = as; 

  return (
    <Tag 
      ref={ref}
      className={`fade-in-up-on-scroll ${inView ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${delay}s` }} // Apply the delay
    >
      {children}
    </Tag>
  );
};

const Me = () => {
  return (
    // Add overflow-hidden to prevent scrollbars during animation
    <section className="bg-black text-white py-10 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        
        {/* --- About Me Section --- */}
        <AnimateOnScroll>
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#FF5310]  mb-6">
              About Me
            </h2>
            <div className="text-gray-300 text-lg space-y-4">
              <p>
                As a Backend Engineer with a passion for building scalable systems, I've 
                dedicated my career to crafting efficient and reliable software solutions. 
                My journey in technology started with a curiosity about how things work 
                under the hood, which led me to specialize in backend development.
              </p>
              <p>
                Currently at Eduport, I work on designing and implementing robust backend 
                systems that power modern educational technology solutions. My focus is on 
                creating maintainable, scalable architectures that can handle complex 
                business logic while maintaining high performance.
              </p>
            </div>
          </div>
        </AnimateOnScroll>
        
        {/* --- Professional Experience Section --- */}
        <div className="mb-16">
          <AnimateOnScroll>
            <h2 className="text-4xl md:text-5xl font-bold text-[#FF5310] mb-10">
              Professional Experience
            </h2>
          </AnimateOnScroll>
          {/* Timeline Container */}
          <div className="relative">
            <div className="absolute left-2 top-0 h-full w-0.5 bg-gray-700 translate-x-1/2"></div>
            
            {experiences.map((item, index) => (
              
                <ExperienceItem
                  title={item.title}
                  company={item.company}
                  date={item.date}
                  details={item.details}
                  tags={item.tags}
                  baseDelay={index * 0.2}
                />
              
            ))}
          </div>
        </div>
        
        {/* --- Technical Expertise Section --- */}
        <div className="mb-16">
          <AnimateOnScroll>
            <h2 className="text-4xl md:text-5xl font-bold text-[#FF5310]  mb-10">
              Technical Expertise
            </h2>
          </AnimateOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {expertise.map((item, index) => (
              // Wrap each card and add a staggered delay
              <AnimateOnScroll key={item.title} delay={index * 0.1}>
                <ExpertiseCard
                  title={item.title}
                  skills={item.skills}
                />
              </AnimateOnScroll>
            ))}
          </div>
        </div>
        
        {/* --- Professional Philosophy Section (MODIFIED) --- */}
        <div>
          <AnimateOnScroll>
            <h2 className="text-4xl md:text-5xl font-bold text-[#FF5310]  mb-10">
              Professional Philosophy
            </h2>
          </AnimateOnScroll>
          
          {/* <-- CHANGED: Removed the AnimateOnScroll wrapper from the whole card */}
          <div className="bg-[#1A1A1B] rounded-lg p-6">
            
            {/* <-- CHANGED: Wrap the <p> tag by itself */}
            <AnimateOnScroll delay={0.1}>
              <p className="text-gray-300 mb-4">
                I believe in writing clean, maintainable code that solves real problems. 
                My approach to software development is guided by these principles:
              </p>
            </AnimateOnScroll>
            
            <ul className="list-disc list-inside text-gray-200 space-y-2">
              {philosophyPoints.map((point, index) => (
                // <-- CHANGED: Wrap each bullet point, use as="li", and stagger the delay
                <AnimateOnScroll
                  key={index}
                  as="li" // <-- Use the 'as' prop so it renders a valid <li>
                  delay={0.2 + index * 0.1} // Stagger delay, starting after the <p>
                >
                  {point}
                </AnimateOnScroll>
              ))}
            </ul>
          </div>
          {/* <-- CHANGED: Removed the closing </AnimateOnScroll> */}

        </div>
        
      </div>

      {/* --- 4. ADD THE CSS FOR THE ANIMATION --- */}
      <style jsx global>{`
        .fade-in-up-on-scroll {
          /* Start hidden */
          opacity: 0;
          transform: translateY(30px);
          /* Define the transition */
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        
        .fade-in-up-on-scroll.is-visible {
          /* End visible */
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  );
};

export default Me;
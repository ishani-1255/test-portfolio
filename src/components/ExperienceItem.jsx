import React from 'react';
import { useInView } from 'react-intersection-observer';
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
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </Tag>
  );
};

const ExperienceItem = ({ title, company, date, details, tags, baseDelay = 0 }) => {
  const dotDelay = baseDelay;
  const headerDelay = baseDelay + 0.1;
  const companyDelay = baseDelay + 0.2;
  const listBaseDelay = baseDelay + 0.3; 
  const tagsDelay = listBaseDelay + (details.length * 0.1); 
  
  return (
    <div className="relative pl-10 mb-10">
      <AnimateOnScroll as="div" delay={dotDelay}>
        <div className="absolute md: -left-8 top-1 w-8 h-8 bg-[#FF5310] -translate-x-4 rounded-full border-4 border-black z-10"></div>
      </AnimateOnScroll>
      <div className=" bg-[#1A1A1B] rounded-lg p-6">

        <AnimateOnScroll delay={headerDelay}>
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-white">
              {title}
            </h3>
            <span className="text-gray text-sm flex-shrink-0 ml-4">
              {date}
            </span>
          </div>
        </AnimateOnScroll>
        <AnimateOnScroll delay={companyDelay}>
          <p className="text-[#FF5310] font-semibold mb-4">
            {company}
          </p>
        </AnimateOnScroll>
        <ul className="list-disc list-inside text-gray-300 text-sm space-y-2 mb-5">
          {details.map((point, index) => (
            <AnimateOnScroll
              key={index}
              as="li"
              delay={listBaseDelay + (index * 0.1)} 
            >
              {point}
            </AnimateOnScroll>
          ))}
        </ul>
        <AnimateOnScroll delay={tagsDelay}>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className=" bg-[#222222] text-gray-300 text-xs font-medium px-3 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </AnimateOnScroll>
      </div>
    </div>
  );
};

export default ExperienceItem;
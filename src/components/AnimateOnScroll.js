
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

export default AnimateOnScroll;
import React from 'react';
import AnimateOnScroll from './AnimateOnScroll'; 

const HighlightCard = ({ item, onClick, delay = 0 }) => {
  const { title, date, imageUrl } = item;

  return (
    <AnimateOnScroll delay={delay}>
      <div
        onClick={onClick}
        className="relative bg-[#1A1A1A] rounded-lg shadow-lg overflow-hidden cursor-pointer transition-all duration-300 group hover:shadow-xl hover:shadow-[#FF5310]/10 break-inside-avoid mb-6"
      >
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
          <h3 className="text-lg font-bold text-white truncate">{title}</h3>
          <p className="text-sm text-[#FF5310] font-semibold">{date}</p>
        </div>
      </div>
    </AnimateOnScroll>
  );
};

export default HighlightCard;
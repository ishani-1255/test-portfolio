import React from 'react';
import { FiCalendar } from 'react-icons/fi';

const BlogCard = ({ title, description, imageUrl, date, link }) => {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group block  bg-[#1A1A1B]  rounded-lg overflow-hidden" 
    >
      <div className="w-full h-56 overflow-hidden"> 
        <img
          src={imageUrl}
          alt={`${title} preview`}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <p className="flex items-center gap-2 text-sm text-gray  mb-3">
          <FiCalendar />
          {date}
        </p>
        
        <h3 className="text-xl font-bold text-white mb-3 leading-tight group-hover:text-[#FF5310]  transition-colors">
          {title}
        </h3>
        
        <p className="text-gray  text-sm">
          {description}
        </p>
      </div>
    </a>
  );
};

export default BlogCard;
import React from 'react';

const TalkCard = ({ title, imageUrl, date, tags, link }) => {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group bg-[#1A1A1B] rounded-lg overflow-hidden flex flex-col transition-all duration-300 hover:bg-[#222222] hover:-translate-y-1" 
    >
      <div className="w-full h-48 bg-[#1A1A1B] overflow-hidden">
        <img
          src={imageUrl}
          alt={`${title} preview`}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-white mb-3 flex-grow group-hover:text-[#FF5310] transition-colors">
          {title}
        </h3>
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag) => (
            <span
              key={tag}
              className=" bg-[#222222] text-gray-300 text-xs font-medium px-3 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
        <p className="text-sm text-gray ">{date}</p>
      </div>
    </a>
  );
};

export default TalkCard;
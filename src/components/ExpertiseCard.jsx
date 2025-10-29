import React from 'react';

const ExpertiseCard = ({ title, skills }) => {
  return (
    <div className=" bg-[#1A1A1B] rounded-lg p-5">
      <h3 className="text-lg font-bold text-white mb-4">
        {title}
      </h3>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className=" bg-[#222222] text-gray-300 text-xs font-medium px-3 py-1 rounded-full"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ExpertiseCard;
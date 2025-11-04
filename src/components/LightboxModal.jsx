import React from 'react';
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const LightboxModal = ({
  isOpen,
  onClose,
  item,
  onNext,
  onPrev,
  hasNext,
  hasPrev,
}) => {
  if (!isOpen || !item) return null;

  const { title, date, description, imageUrl, tags } = item;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black bg-opacity-90 flex justify-center items-center p-4 transition-opacity duration-300"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative bg-[#1A1A1A] text-white rounded-xl shadow-lg 
                   w-[95vw] h-[60vh] md:w-[900px] md:h-[400px] 
                   p-4 md:p-6 flex flex-col md:flex-row gap-6"
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 bg-[#FF5310] text-black rounded-full p-1.5"
        >
          <FiX size={20} />
        </button>
        <div className="w-full md:w-[450px] flex-shrink-0">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-64 md:h-full object-cover rounded-lg"
          />
        </div>
        <div className="w-full md:flex-1 flex flex-col overflow-y-auto pr-2">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">{title}</h2>
          <p className="text-[#FF5310] text-md font-semibold mb-4">{date}</p>
          <p className="text-gray-300 text-sm mb-6">{description}</p>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="bg-[#222228] text-gray-300 text-xs font-medium px-3 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {hasPrev && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          className="absolute bottom-6 left-6 md:left-8 md:top-1/2 md:-translate-y-1/2 md:bottom-auto bg-white/10 p-2 rounded-full text-white hover:bg-white/20 transition-all"
        >
          <FiChevronLeft size={28} />
        </button>
      )}
      {hasNext && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          className="absolute bottom-6 right-6 md:right-8 md:top-1/2 md:-translate-y-1/2 md:bottom-auto bg-white/10 p-2 rounded-full text-white hover:bg-white/20 transition-all"
        >
          <FiChevronRight size={28} />
        </button>
      )}
    </div>
  );
};

export default LightboxModal;
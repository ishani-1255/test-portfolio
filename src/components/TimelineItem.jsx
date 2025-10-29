import React from 'react';
// --- 1. IMPORT YOUR ANIMATION COMPONENT ---
import AnimateOnScroll from './AnimateOnScroll'; // <-- ADDED (Adjust path if needed)

// --- 2. ACCEPT 'baseDelay' PROP ---
const TimelineItem = ({ item, align, baseDelay = 0 }) => {
  const { title, date, description, imageUrl, tags } = item;
  const isTextLeft = align === 'left';

  // --- 3. DEFINE STAGGERED DELAYS ---
  const dotDelay = baseDelay;                // <-- ADDED
  const imageDelay = baseDelay + 0.1;        // <-- ADDED
  const textDelay = baseDelay + 0.2;         // <-- ADDED


  const TextContent = ({ alignment = 'left' }) => (
    <div className="bg-[#1A1A1A] p-6 rounded-lg shadow-lg">
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-[#FF5310] text-sm font-semibold mb-3">{date}</p>
      <p className="text-gray-300 text-sm mb-4">{description}</p>
      <div
        className={`flex flex-wrap gap-2 ${
          alignment === 'left' ? 'justify-start' : 'justify-end'
        }`}
      >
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
  );
  const ImageContent = () => (
    <img
      src={imageUrl}
      alt={title}
      className="w-full h-[200px] rounded-lg shadow-lg object-cover aspect-video"
    />
  );

  return (
    <div className="relative w-full my-10">
      {/* --- 4. ANIMATE THE DOT --- */}
      <AnimateOnScroll delay={dotDelay}> {/* <-- ADDED WRAPPER */}
        <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-4 w-8 h-8 bg-[#FF5310] rounded-full border-4 border-black z-10"></div>
      </AnimateOnScroll> {/* <-- ADDED WRAPPER */}

      {/* --- 5. ANIMATE MOBILE LAYOUT --- */}
      <div className="block md:hidden pl-12">
        <AnimateOnScroll delay={imageDelay}> {/* <-- ADDED WRAPPER */}
          <div className="mb-4">
            <ImageContent />
          </div>
        </AnimateOnScroll> {/* <-- ADDED WRAPPER */}
        
        <AnimateOnScroll delay={textDelay}> {/* <-- ADDED WRAPPER */}
          <div className="text-left">
            <TextContent alignment="left" />
          </div>
        </AnimateOnScroll> {/* <-- ADDED WRAPPER */}
      </div>

      {/* --- 6. ANIMATE DESKTOP LAYOUT --- */}
      <div className="hidden md:flex items-center w-full">
        {isTextLeft ? (
          <>
            <div className="w-1/2 px-8 text-left">
              <AnimateOnScroll delay={textDelay}> {/* <-- ADDED WRAPPER */}
                <TextContent alignment="left" />
              </AnimateOnScroll> {/* <-- ADDED WRAPPER */}
            </div>
            <div className="w-1/2 px-8">
              <AnimateOnScroll delay={imageDelay}> {/* <-- ADDED WRAPPER */}
                <ImageContent />
              </AnimateOnScroll> {/* <-- ADDED WRAPPER */}
            </div>
          </>
        ) : (
          <>
            <div className="w-1/2 px-8">
              <AnimateOnScroll delay={imageDelay}> {/* <-- ADDED WRAPPER */}
                <ImageContent />
              </AnimateOnScroll> {/* <-- ADDED WRAPPER */}
            </div>
            <div className="w-1/2 px-8 text-right">
              <AnimateOnScroll delay={textDelay}> {/* <-- ADDED WRAPPER */}
                <TextContent alignment="right" />
              </AnimateOnScroll> {/* <-- ADDED WRAPPER */}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default TimelineItem;
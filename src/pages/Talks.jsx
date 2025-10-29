import { useState } from 'react';
import TalkCard from '../components/TalkCard';

// --- IMPORT YOUR TALK IMAGES ---
import studyJamsWeb from '../assets/dummy.png'; 
import studyJamsGit from '../assets/dummy.png'; 

// --- 1. IMPORT THE ANIMATION COMPONENT ---
import AnimateOnScroll from '../components/AnimateOnScroll'; // <-- ADDED

// --- ALL TALKS DATA ---
const allTalks = [
  {
    id: 1,
    title: 'How to build a web app? | THH Study Jams | ...',
    imageUrl: studyJamsWeb,
    date: '16-01-2025',
    tags: ['Tinkerhub', 'Web', 'Github'],
    link: 'https://www.youtube.com/watch?v=example1' 
  },
  {
    id: 2,
    title: 'Git and GitHub Basics | THH Study Jams | ...',
    imageUrl: studyJamsGit,
    date: '16-01-2025',
    tags: ['Git', 'Github'],
    link: 'https://www.youtube.com/watch?v=example2'
  },
];

// --- FILTER CATEGORIES ---
const filterButtons = ['All', 'Git', 'Github', 'Tinkerhub', 'Web'];


const Talks = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredTalks = activeFilter === 'All'
    ? allTalks
    : allTalks.filter(talk => talk.tags.includes(activeFilter));

  return (
    // <-- ADDED overflow-hidden
    <section className="bg-black text-white py-10 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto">

        {/* --- 2. WRAP HEADER --- */}
        <AnimateOnScroll>
          <h2 className="text-4xl md:text-5xl font-bold text-[#FF5310]  mb-4">
            Talks
          </h2>
        </AnimateOnScroll>

        {/* --- 3. WRAP DESCRIPTION (with delay) --- */}
        <AnimateOnScroll delay={0.1}>
          <p className="text-lg text-gray-300 max-w-2xl mb-12">
            A collection of my talks, presentations, and workshops on various topics.
          </p>
        </AnimateOnScroll>

        {/* --- 4. WRAP FILTER BUTTONS (with delay) --- */}
        <AnimateOnScroll delay={0.2}>
          <div className="flex flex-wrap gap-3 mb-10">
            {filterButtons.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeFilter === filter
                    ? 'bg-white text-black' 
                    : 'bg-[#1A1A1B] text-gray-300 hover:bg-[#222222]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </AnimateOnScroll>

        {/* --- 5. WRAP TALKS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTalks.length > 0 ? (
            filteredTalks.map((talk, index) => (
              // <-- ADDED wrapper with staggered delay
              <AnimateOnScroll key={talk.id} delay={index * 0.1}>
                <TalkCard
                  // key={talk.id} // Key is now on the wrapper
                  title={talk.title}
                  imageUrl={talk.imageUrl}
                  date={talk.date}
                  tags={talk.tags}
                  link={talk.link}
                />
              </AnimateOnScroll>
            ))
          ) : (
            // <-- ADDED wrapper for "No talks" message
            <AnimateOnScroll as="p" className="text-gray col-span-full text-center">
              No talks found for the "{activeFilter}" category.
            </AnimateOnScroll>
          )}
        </div>
        
      </div>

      {/* --- 6. ADD THE CSS --- */}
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

export default Talks;
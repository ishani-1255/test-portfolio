import { useState, useMemo } from 'react';
import { FiFilter } from 'react-icons/fi';
import FilterModal from '../components/FilterModal';
import TimelineItem from '../components/TimelineItem';
import AnimateOnScroll from '../components/AnimateOnScroll'; 

import klfImage from '../assets/dummy.png';
import onamImage from '../assets/dummy.png';

const allHighlightsData = [
  {
    id: 1,
    title: 'KLF 2025 at Kozhikode',
    date: 'January 25, 2025',
    description:
      'Had a refreshing time at Kerala Literature Festival 2025 in Kozhikode, enjoying stories and conversations beyond my usual tech world.',
    imageUrl: klfImage,
    tags: ['2025', 'literature', 'klf', 'event'],
  },
  {
    id: 2,
    title: 'Onam Celebration Eduport',
    date: 'October 4, 2024',
    description: 'First Onam: Celebrating Tradition Beyond the First Paycheck',
    imageUrl: onamImage,
    tags: ['2024', 'celebration', 'eduport', 'onam'],
  },
   {
    id: 3,
    title: 'Onam Celebration Eduport',
    date: 'October 4, 2024',
    description: 'First Onam: Celebrating Tradition Beyond the First Paycheck',
    imageUrl: onamImage,
    tags: ['2024', 'celebration', 'eduport', 'onam'],
  },
   {
    id: 4,
    title: 'Onam Celebration Eduport',
    date: 'October 4, 2024',
    description: 'First Onam: Celebrating Tradition Beyond the First Paycheck',
    imageUrl: onamImage,
    tags: ['2024', 'celebration', 'eduport', 'onam'],
  },
];

const ALL_YEARS = ['2025', '2024', '2023'];

const ALL_CATEGORIES = ['celebration','cusat','eduport','entrepreneurship','event','eventsradar','farewell','graduation','iedc','klf','lamsta','leadership','literature','makeaton','onam','organising','python','session','startup','tedx',
];

const Highlights = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedYears, setSelectedYears] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);

  const filteredHighlights = useMemo(() => {
    return allHighlightsData.filter((item) => {
      const yearMatch =
        selectedYears.length === 0 ||
        item.tags.some((tag) => selectedYears.includes(tag));
      const categoryMatch =
        selectedCategories.length === 0 ||
        item.tags.some((tag) => selectedCategories.includes(tag));
      return yearMatch && categoryMatch;
    });
  }, [selectedYears, selectedCategories]);

  const handleApplyFilters = (newYears, newCategories) => {
    setSelectedYears(newYears);
    setSelectedCategories(newCategories);
  };

  return (
    <>
      <section className="bg-black text-white py-10 px-4 min-h-screen overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <AnimateOnScroll>
            <h2 className="text-4xl md:text-5xl font-bold text-[#FF5310]  mb-4">
              Highlights
            </h2>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.1}>
            <p className="text-lg text-gray-300 max-w-3xl mb-8">
              A curated collection of significant moments and achievements that have
              shaped my journey. Each milestone represents a step forward in my
              personal and professional growth.
            </p>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.2}>
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 bg-[#222223] text-gray-300 px-4 py-2 rounded-lg hover:bg-[#1A1A1B]"
            >
              <FiFilter size={16} />
              Filter
            </button>
          </AnimateOnScroll>
          <div className="relative mt-12">
            <div className="absolute left-4 top-0 h-full w-0.5 bg-gray-700 md:left-1/2 md:-translate-x-1/2"></div>
            {filteredHighlights.length > 0 ? (
              filteredHighlights.map((item, index) => (
                <TimelineItem
                  key={item.id}
                  item={item}
                  align={index % 2 === 0 ? 'left' : 'right'}
                  baseDelay={index * 0.2} 
                />
              ))
            ) : (
              <AnimateOnScroll>
                <p className="text-center text-gray py-10">
                  No highlights match your selected filters.
                </p>
              </AnimateOnScroll>
            )}
          </div>
        </div>
      </section>
      <FilterModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onApply={handleApplyFilters}
        allYears={ALL_YEARS}
        allCategories={ALL_CATEGORIES}
        currentYears={selectedYears}
        currentCategories={selectedCategories}
      />
      <style jsx global>{`
        .fade-in-up-on-scroll {
          opacity: 0;
          transform: translateY(30px);
          /* Define the transition */
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        
        .fade-in-up-on-scroll.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </>
  );
};

export default Highlights;
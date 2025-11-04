import { useState, useMemo } from 'react';
import { FiFilter } from 'react-icons/fi';
import FilterModal from '../components/FilterModal';
import AnimateOnScroll from '../components/AnimateOnScroll';
import HighlightCard from '../components/HighlightCard'; 
import LightboxModal from '../components/LightboxModal'; 


import klfImage from '../assets/dummy.png';
import onamImage from '../assets/dummy.png';

const allHighlightsData = [
  { id: 1, title: 'KLF 2025 at Kozhikode', date: 'January 25, 2025', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.', imageUrl: klfImage, tags: ['2025', 'literature', 'klf', 'event'] },
  { id: 2, title: 'Onam Celebration Eduport', date: 'October 4, 2024', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.', imageUrl: 'https://static.vecteezy.com/vite/assets/photo-masthead-375-BoK_p8LG.webp', tags: ['2024', 'celebration', 'eduport', 'onam'] },
  { id: 3, title: 'Another Onam Celebration', date: 'October 4, 2024', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRN_XXSyurR9URFgpCWIxupleNhqa9AtkkaJw&s', tags: ['2024', 'celebration', 'eduport', 'onam'] },
  { id: 4, title: 'More Onam', date: 'October 4, 2024', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.', imageUrl: klfImage, tags: ['2024', 'celebration', 'eduport', 'onam'] },
];
const ALL_YEARS = ['2025', '2024', '2023'];
const ALL_CATEGORIES = ['celebration', 'cusat', 'eduport', 'entrepreneurship', 'event', 'eventsradar', 'farewell', 'graduation', 'iedc', 'klf', 'lamsta', 'leadership', 'literature', 'makeaton', 'onam', 'organising', 'python', 'session', 'startup', 'tedx'];

const Highlights = () => {
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [selectedYears, setSelectedYears] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [selectedItemIndex, setSelectedItemIndex] = useState(null);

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
  const handleOpenLightbox = (index) => {
    setSelectedItemIndex(index);
    setIsLightboxOpen(true);
  };

  const handleCloseLightbox = () => {
    setIsLightboxOpen(false);
    setSelectedItemIndex(null);
  };

  const handleNextItem = () => {
    if (selectedItemIndex < filteredHighlights.length - 1) {
      setSelectedItemIndex(selectedItemIndex + 1);
    }
  };

  const handlePrevItem = () => {
    if (selectedItemIndex > 0) {
      setSelectedItemIndex(selectedItemIndex - 1);
    }
  };

  return (
    <>
      <section className="bg-black text-white py-10 px-4 min-h-screen overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <AnimateOnScroll>
            <h2 className="text-4xl md:text-5xl font-bold text-[#FF5310] mb-4">
             Achievements
            </h2>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.1}>
            <p className="text-lg text-gray-300 max-w-3xl mb-8">
              A curated collection of significant moments and achievements that
              have shaped my journey. Each milestone represents a step forward
              in my personal and professional growth.
            </p>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.2}>
            <button
              onClick={() => setIsFilterModalOpen(true)}
              className="flex items-center gap-2 bg-[#222223] text-gray-300 px-4 py-2 rounded-lg hover:bg-[#1A1A1B]"
            >
              <FiFilter size={16} />
              Filter
            </button>
          </AnimateOnScroll>

          <div className="mt-12">
            {filteredHighlights.length > 0 ? (
              <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
                {filteredHighlights.map((item, index) => (
                  <HighlightCard
                    key={item.id}
                    item={item}
                    onClick={() => handleOpenLightbox(index)}
                    delay={index * 0.1}
                  />
                ))}
              </div>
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
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        onApply={handleApplyFilters}
        allYears={ALL_YEARS}
        allCategories={ALL_CATEGORIES}
        currentYears={selectedYears}
        currentCategories={selectedCategories}
      />

      <LightboxModal
        isOpen={isLightboxOpen && selectedItemIndex !== null}
        onClose={handleCloseLightbox}
        item={
          selectedItemIndex !== null
            ? filteredHighlights[selectedItemIndex]
            : null
        }
        onNext={handleNextItem}
        onPrev={handlePrevItem}
        hasNext={selectedItemIndex < filteredHighlights.length - 1}
        hasPrev={selectedItemIndex > 0}
      />
      <style jsx global>{`
        .fade-in-up-on-scroll {
          opacity: 0;
          transform: translateY(30px);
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
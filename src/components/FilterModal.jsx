import { useState, useEffect } from 'react';
import { FiX } from 'react-icons/fi';

const TagButton = ({ label, isSelected, onClick }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
      isSelected
        ? 'bg-[#FF5310] text-black'
        : 'bg-[#222223] text-gray-300 hover:bg-[#1A1A11]'
    }`}
  >
    {label}
  </button>
);

const FilterModal = ({
  isOpen,
  onClose,
  onApply,
  allYears,
  allCategories,
  currentYears,
  currentCategories,
}) => {
  // Use temporary state to hold selections until user clicks "Apply"
  const [tempYears, setTempYears] = useState(currentYears);
  const [tempCategories, setTempCategories] = useState(currentCategories);

  // Reset temp state if the modal is re-opened
  useEffect(() => {
    if (isOpen) {
      setTempYears(currentYears);
      setTempCategories(currentCategories);
    }
  }, [isOpen, currentYears, currentCategories]);

  const handleToggle = (item, list, setList) => {
    if (list.includes(item)) {
      setList(list.filter((i) => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  const handleClear = () => {
    setTempYears([]);
    setTempCategories([]);
  };

  const handleApply = () => {
    onApply(tempYears, tempCategories);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-40 bg-black bg-opacity-80 flex justify-center items-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative bg-[#1A1A1A] text-white rounded-xl shadow-lg w-full max-w-lg p-6 flex flex-col max-h-[90vh]"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white"
        >
          <FiX size={24} />
        </button>

        <div className="flex-shrink-0">
          <h2 className="text-2xl font-bold mb-2">Filter Timeline</h2>
          <p className="text-gray-400 mb-6">
            Select tags to filter the timeline events
          </p>
        </div>
        <div className="overflow-y-auto flex-grow my-4 pr-2">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-[#FF5310] mb-3">Years</h3>
            <div className="flex flex-wrap gap-2">
              {allYears.map((year) => (
                <TagButton
                  key={year}
                  label={year}
                  isSelected={tempYears.includes(year)}
                  onClick={() => handleToggle(year, tempYears, setTempYears)}
                />
              ))}
            </div>
          </div>
          <div className="mb-2">
            <h3 className="text-lg font-semibold text-[#FF5310] mb-3">
              Categories
            </h3>
            <div className="flex flex-wrap gap-2">
              {allCategories.map((cat) => (
                <TagButton
                  key={cat}
                  label={cat}
                  isSelected={tempCategories.includes(cat)}
                  onClick={() =>
                    handleToggle(cat, tempCategories, setTempCategories)
                  }
                />
              ))}
            </div>
          </div>
        </div>
        <div className="flex-shrink-0 flex flex-col-reverse sm:flex-row sm:justify-between sm:items-center border-t border-gray-700 pt-4 gap-4">
          <span className="text-sm text-gray-400">
            {tempYears.length + tempCategories.length} tags selected
          </span>
          <div className="flex flex-col-reverse sm:flex-row w-full sm:w-auto gap-3">
            <button
              onClick={handleClear}
              className="w-full sm:w-auto text-gray-300 hover:text-white font-medium px-4 py-2 rounded-lg transition-colors hover:bg-[#222223]"
            >
              Clear
            </button>
            <button
              onClick={handleApply}
              className="w-full sm:w-auto bg-[#FF5310] text-black font-bold px-6 py-2 rounded-lg hover:bg-[#ff6a3a] transition-colors"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterModal;
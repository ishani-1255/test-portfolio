import { Link } from 'react-router-dom';

const ExploreCard = ({ linkTo, title, description, imageUrl, previewText }) => {
  return (
    <Link
      to={linkTo}
      className="group block bg-[#1A1A1B] rounded-lg overflow-hidden transition-all duration-300 hover:bg-[#1A1A1B] hover:-translate-y-1"
    >
      <div className="h-48  flex items-center justify-center overflow-hidden relative">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={`${title} preview`}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <h3 className="text-4xl font-extrabold text-white">
              {previewText}
            </h3>
          </div>
        )}
      </div>
      <div className="p-5">
        <div className="flex justify-between items-center mb-2">
          <h4 className="text-xl font-bold text-white">{title}</h4>
          <span className="text-gray  transition-transform duration-300 group-hover:text-[#FF5310]  group-hover:translate-x-1">
            →
          </span>
        </div>
        <p className="text-sm text-gray ">
          {description}
        </p>
      </div>
    </Link>
  );
};

export default ExploreCard;
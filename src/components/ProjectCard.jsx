import { FiGithub, FiExternalLink } from 'react-icons/fi';

const ProjectCard = ({ title, description, imageUrl, tags, codeLink, demoLink }) => {
  return (

    <div className="group relative h-[480px] w-full max-w-sm mx-auto">

      <div className="relative z-10 bg-[#1A1A1B] rounded-lg overflow-hidden flex flex-col h-full
                      transition-all duration-300 ease-in-out
                      opacity-75 group-hover:opacity-100 {/* <-- Alternative classes */}
                      group-hover:scale-[1.03] group-hover:-translate-y-2">

        <div className="w-full h-48 overflow-hidden">
          <img 
            src={imageUrl} 
            alt={`${title} preview`}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" // Image scales inside card
          />
        </div>

        <div className="p-5 flex flex-col flex-grow">
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#FF5310] transition-colors">
            {title}
          </h3>
          
          <p className="text-gray-300 text-sm mb-4 flex-grow">
            {description}
          </p>
          

          <div className="flex flex-wrap gap-2 mb-5">
            {tags.map((tag) => (
              <span 
                key={tag} 
                className="bg-[#FF5310] bg-opacity-20 text-[#FF5310] text-xs font-semibold px-3 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-5 text-sm">
            {codeLink && (
              <a 
                href={codeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white flex items-center gap-1.5 transition-colors"
              >
                <FiGithub />
                Code
              </a>
            )}
            {demoLink && (
              <a 
                href={demoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white flex items-center gap-1.5 transition-colors"
              >
                <FiExternalLink />
                Demo
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0  bg-gradient-to-t from-[#FF5310] to-transparent rounded-lg
                      opacity-0 blur-lg transition-all duration-300 ease-in-out
                      group-hover:opacity-60 group-hover:scale-105 group-hover:h-[40px]">
      </div>
      
    </div>
  );
};

export default ProjectCard;
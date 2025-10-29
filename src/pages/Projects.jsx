import ProjectCard from '../components/ProjectCard';
import AnimateOnScroll from '../components/AnimateOnScroll'; 

import devbIoPreview from '../assets/dummy.png'; 
import kwaPreview from '../assets/dummy.png'; 
import makeMoreReviewsPreview from '../assets/dummy.png'; 

const projects = [
  {
    title: 'devb.io',
    description: 'An innovative platform that automatically generates professional developer portfolios directly from GitHub profiles, leveraging AI to enhance and update professional representations.',
    imageUrl: devbIoPreview,
    tags: ['Python', 'Github Actions', 'FastAPI'],
    codeLink: 'https://github.com/sunithvs/devb.io', 
    demoLink: 'https://devb.io', 
  },
  {
    title: 'Jal Geo Collect',
    description: 'Lead a team of 5 for the development of GIS software for "Kerala Water Authority" to collect and manage the data of water and sewerage infrastructure. Also architected and developed the backend system.',
    imageUrl: kwaPreview,
    tags: ['Leadership', 'Management', 'System Design'],
    codeLink: 'https://github.com/sunithvs/devb.io', 
    demoLink: 'https://devb.io', 
  },
  {
    title: 'Make More Reviews',
    description: 'A review collection and management platform created for integrating review for devb.io other my products. This project is vibe coded in a weekend',
    imageUrl: makeMoreReviewsPreview,
    tags: ['Next JS', 'Vibe coding', 'Supabase'],
    codeLink: 'https://github.com/sunithvs/make-more-reviews', 
    demoLink: 'https://makemorereviews.com', 
  },
];

const Projects = () => {
  return (
    <section className="bg-black text-white py-10 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <AnimateOnScroll>
          <h2 className="text-4xl md:text-5xl font-bold text-[#FF5310]  mb-4">
            Featured Projects
          </h2>
        </AnimateOnScroll>

        <AnimateOnScroll delay={0.1}>
          <p className="text-lg text-gray-300 max-w-2xl mb-12">
            A collection of projects that showcase my skills and experiences
          </p>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <AnimateOnScroll key={project.title} delay={index * 0.1}>
              <ProjectCard
                title={project.title}
                description={project.description}
                imageUrl={project.imageUrl}
                tags={project.tags}
                codeLink={project.codeLink}
                demoLink={project.demoLink}
              />
            </AnimateOnScroll>
          ))}
        </div>
        
      </div>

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

export default Projects;
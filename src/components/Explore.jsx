import ExploreCard from './ExploreCard';
import projectsPreview from '../assets/dummy.png';
import blogPreview from '../assets/dummy.png';
import talksPreview from '../assets/dummy.png';
import highlightsPreview from '../assets/dummy.png';
const exploreItems = [
  {
    type: 'text',
    previewText: 'ABOUT',
    title: 'About',
    description: 'Learn more about my journey, skills, and experiences.',
    link: '/me'
  },
  {
    type: 'image',
    imageUrl: projectsPreview,
    title: 'Projects',
    description: 'Explore my latest projects and contributions.',
    link: '/projects'
  },
  {
    type: 'image',
    imageUrl: blogPreview,
    title: 'Blog',
    description: 'Read my thoughts on technology and development.',
    link: '/blog'
  },
  {
    type: 'image',
    imageUrl: talksPreview,
    title: 'Talks',
    description: 'Watch my talks and presentations on various tech topics.',
    link: '/talks'
  },
  {
    type: 'image',
    imageUrl: highlightsPreview,
    title: 'Achievements',
    description: 'Check out the highlights of my journey.',
    link: '/achievements'
  },
  {
    type: 'text',
    previewText: 'CONTACT',
    title: 'Contact',
    description: 'Get in touch with me for collaborations or opportunities.',
    link: '/contact'
  }
];

const Explore = () => {
  return (
    <section className="py-20 px-4 md:px-1 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-white mb-8">Explore</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {exploreItems.map((item) => (
          <ExploreCard
            key={item.title}
            linkTo={item.link}
            title={item.title}
            description={item.description}
            imageUrl={item.type === 'image' ? item.imageUrl : null}
            previewText={item.type === 'text' ? item.previewText : null}
          />
        ))}
      </div>
    </section>
  );
};
export default Explore;
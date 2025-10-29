import { useState } from 'react';
import BlogCard from '../components/BlogCard';

// --- IMPORT YOUR BLOG IMAGES ---
import autoPrImage from '../assets/dummy.png';
import pollFlowImage from '../assets/dummy.png';

// --- 1. IMPORT THE ANIMATION COMPONENT ---
import AnimateOnScroll from '../components/AnimateOnScroll'; // <-- ADDED

// --- ALL BLOGS DATA ---
const allBlogs = [
  {
    id: 1,
    title: "The Lazy Developer's Guide to Automation: How I Made GitHub Wo...",
    description: "The Lazy Developer's Guide to Automation: How I Made GitHub Work for Me Picture this: it's...",
    date: 'January 14, 2025',
    imageUrl: autoPrImage,
    link: 'https://medium.com/example-link-1', 
    tags: ['GitHub Actions', 'Automation', 'Medium']
  },
  {
    id: 2,
    title: 'How I Built & Deployed a Real-time Polling App in 30 Minutes',
    description: 'So today during our sprint meeting, something pretty relatable happened. We needed to run...',
    date: 'January 8, 2025',
    imageUrl: pollFlowImage,
    link: 'https://medium.com/example-link-2',
    tags: ['Real-time', 'Polling', 'Medium']
  },
];

// --- FILTER CATEGORIES ---
const filterButtons = [
  'All', 
  'Medium', 
  'GitHub Actions', 
  'Automation', 
  'Real-time', 
  'Polling'
];

const Blog = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredBlogs = activeFilter === 'All'
    ? allBlogs
    : allBlogs.filter(blog => blog.tags.includes(activeFilter));

  return (
    <section className="bg-black text-white py-10 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto">

        <AnimateOnScroll>
          <h2 className="text-4xl md:text-5xl font-bold text-[#FF5310]  mb-4">
            My Blogs
          </h2>
        </AnimateOnScroll>
        <AnimateOnScroll delay={0.1}>
          <p className="text-lg text-gray-300 max-w-2xl mb-12">
            My Experiences, Lessons, and Technical Journeys
          </p>
        </AnimateOnScroll>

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


        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
          {filteredBlogs.length > 0 ? (
            filteredBlogs.map((blog, index) => (
              <AnimateOnScroll key={blog.id} delay={index * 0.1}>
                <BlogCard
                  title={blog.title}
                  description={blog.description}
                  imageUrl={blog.imageUrl}
                  date={blog.date}
                  link={blog.link}
                />
              </AnimateOnScroll>
            ))
          ) : (
            // <-- ADDED wrapper for "No blogs" message
            <AnimateOnScroll as="p" className="text-gray col-span-full text-center">
              No blogs found for the "{activeFilter}" category.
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

export default Blog;
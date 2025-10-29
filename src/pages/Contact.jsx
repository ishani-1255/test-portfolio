import { SiLinkedin, SiGithub } from 'react-icons/si';
import { HiMail } from 'react-icons/hi'; 
import AnimateOnScroll from '../components/AnimateOnScroll'; 

const contactPlatforms = [
  {
    name: '@alosh',
    description: 'Connect on LinkedIn',
    link: 'https://linkedin.com/in/alosh', 
    icon: SiLinkedin,
    iconBgClass: 'bg-blue-600',
    iconColorClass: 'text-white'
  },
  {
    name: '@alosh',
    description: 'Follow on GitHub',
    link: 'https.github.com/alosh', 
    icon: SiGithub,
    iconBgClass: 'bg-white',
    iconColorClass: 'text-black'
  },
  {
    name: 'hi@alosh.com',
    description: 'Send an email',
    link: 'mailto:hi@alosh.com',
    icon: HiMail,
    iconBgClass: 'bg-red', 
    iconColorClass: 'text-white'
  }
];

const Contact = () => {
  return (
    <section className="bg-black text-white py-10 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <AnimateOnScroll>
          <h2 className="text-4xl md:text-5xl font-bold text-[#FF5310]  mb-4">
            Let's Connect
          </h2>
        </AnimateOnScroll>
        <AnimateOnScroll delay={0.1}>
          <p className="text-lg text-gray-300 max-w-2xl mb-12">
            Feel free to reach out through any of these platforms. I'm always open 
            to new connections and conversations.
          </p>
        </AnimateOnScroll>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          
          {contactPlatforms.map((platform, index) => ( 
            <AnimateOnScroll key={platform.name} delay={0.2 + (index * 0.1)}>
              <a
                href={platform.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#1A1A1B] rounded-lg p-6 flex flex-col items-center text-center transition-all duration-300 hover:bg-[#222222] hover:-translate-y-1 h-full"
              >
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-5 ${platform.iconBgClass}`}>
                  <platform.icon className={`w-8 h-8 ${platform.iconColorClass}`} />
                </div>
                <h3 className="text-xl font-semibold text-white mb-1">
                  {platform.name}
                </h3>
                <p className="text-sm text-gray">
                  {platform.description}
                </p>
              </a>
            </AnimateOnScroll>
          ))}

        </div>
      </div>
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
      
    </section>
  );
};

export default Contact;
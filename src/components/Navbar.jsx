import { useState } from 'react';
import { NavLink } from 'react-router-dom';

const links = [
  { name: 'Home', path: '/' },
  { name: 'Me', path: '/me' },
  { name: 'Blog', path: '/blog' },
  { name: 'Achievements', path: '/achievements' },
  { name: 'Talks', path: '/talks' },
  { name: 'Projects', path: '/projects' },
  { name: 'Contact', path: '/contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full py-5 bg-[#1A1A1B]">
      <div className="max-w-6xl mx-auto px-4 flex justify-end items-center">
        <ul className="hidden md:flex w-full justify-center items-center space-x-6 md:space-x-8">
          {links.map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  `
                  text-sm font-medium transition-colors relative 
                  after:content-[''] after:absolute after:left-0 after:-bottom-1 
                  after:w-full after:h-[2px] after:bg-[#FF5310] 
                  after:origin-center after:transition-transform after:duration-200 after:ease-out
                  after:scale-x-0
                  ${
                    isActive
                      ? 'text-[#FF5310] after:scale-x-100'
                      : 'text-gray-400 hover:text-white hover:after:scale-x-100'
                  }
                  `
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>
        <button
          className="md:hidden text-white text-2xl relative z-50"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? '✕' : '☰'}
        </button>
      </div>
      {isOpen && (
        <ul className="md:hidden fixed inset-0 z-40 bg-[#1A1A1B] flex flex-col items-center justify-center space-y-6">
          {links.map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.path}
                onClick={() => setIsOpen(false)} 
                className={({ isActive }) =>
                  `
                  text-2xl font-medium transition-colors relative
                  ${isActive ? 'text-[#FF5310]' : 'text-gray-300 hover:text-white'}
                  `
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
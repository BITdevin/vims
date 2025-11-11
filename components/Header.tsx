import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { NAV_LINKS } from '../constants';
import { FiMenu, FiX } from 'react-icons/fi';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const navLinkClasses = "block py-2 px-3 text-primary rounded md:bg-transparent md:border-0 hover:text-accent md:p-0 transition-colors";
  const activeNavLinkClasses = "text-accent font-semibold";

  return (
    <header
      className={`fixed w-full z-20 top-0 start-0 transition-all duration-300 ${
        isScrolled ? 'py-2 bg-white/90 backdrop-blur-sm shadow-md' : 'py-4 bg-transparent'
      }`}
    >
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto px-4">
        <Link to="/" className="flex items-center space-x-3 rtl:space-x-reverse">
          <img src="media/logo-clean.png" className="h-14" alt="Vimtsire Logo" />
        </Link>
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          type="button"
          className={`inline-flex items-center p-2 w-10 h-10 justify-center text-sm rounded-lg md:hidden focus:outline-none focus:ring-2 focus:ring-gray-200 ${isScrolled || isMenuOpen ? 'text-primary' : 'text-white'}`}
          aria-controls="navbar-default"
          aria-expanded={isMenuOpen}
        >
          <span className="sr-only">Open main menu</span>
          {isMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
        </button>
        <nav className={`w-full md:block md:w-auto transition-all duration-300 ease-in-out ${ isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 md:opacity-100 md:max-h-full overflow-hidden' }`} id="navbar-default">
          <ul className={`font-medium flex flex-col p-4 md:p-0 mt-4 border rounded-lg md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 ${isMenuOpen ? 'bg-white border-gray-100' : 'bg-transparent border-none'}`}>
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) => `${navLinkClasses} ${isScrolled || isMenuOpen ? 'text-primary' : 'text-white md:text-shadow-sm'} ${isActive ? activeNavLinkClasses : ''}`}
                  onClick={() => setIsMenuOpen(false)}
                  style={{ textShadow: isScrolled || isMenuOpen ? 'none' : '1px 1px 3px rgba(0,0,0,0.5)' }}
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
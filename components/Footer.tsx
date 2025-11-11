import React from 'react';
import { Link } from 'react-router-dom';
import { NAV_LINKS } from '../constants';
import { FaFacebook, FaTwitter, FaLinkedin } from 'react-icons/fa';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-white">
      <div className="mx-auto w-full max-w-screen-xl p-4 py-6 lg:py-8">
        <div className="md:flex md:justify-between">
          <div className="mb-6 md:mb-0">
            <Link to="/" className="flex items-center">
              <img src="media/logo-clean.png" className="h-14 me-3" alt="Vimtsire Logo" />
            </Link>
            <p className="mt-2 text-gray-400 max-w-xs">Your Shield Across South Africa. 25 years of professional security solutions you can trust.</p>
             <div className="mt-4 flex items-center space-x-2">
              <img src="media/psira-badge.png" alt="PSIRA Compliant" className="h-16"/>
              <span className="text-sm font-semibold text-gray-300">593523</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-3">
            <div>
              <h2 className="mb-6 text-sm font-semibold uppercase text-white">Quick Links</h2>
              <ul className="text-gray-400 font-medium">
                {NAV_LINKS.map(link => (
                    <li className="mb-4" key={link.path}>
                        <Link to={link.path} className="hover:text-accent transition-colors">{link.name}</Link>
                    </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="mb-6 text-sm font-semibold uppercase text-white">Legal</h2>
              <ul className="text-gray-400 font-medium">
                <li className="mb-4">
                  <Link to="/privacy" className="hover:text-accent transition-colors">Privacy Policy</Link>
                </li>
                <li>
                  <Link to="/terms" className="hover:text-accent transition-colors">Terms & Conditions</Link>
                </li>
              </ul>
            </div>
            <div>
                <h2 className="mb-6 text-sm font-semibold uppercase text-white">Contact</h2>
                <ul className="text-gray-400 font-medium">
                    <li className="mb-2"><a href="mailto:info@vimtsire.co.za" className="hover:text-accent transition-colors">info@vimtsire.co.za</a></li>
                    <li className="mb-2"><a href="tel:0119414615" className="hover:text-accent transition-colors">Tel: 011 941 4615</a></li>
                    <li className="mb-2"><a href="tel:0860109373" className="hover:text-accent transition-colors">Toll-Free: 086 010 9373</a></li>
                    <li><a href="tel:0827624030" className="hover:text-accent transition-colors">24hr Control: 082 762 4030</a></li>
                </ul>
            </div>
          </div>
        </div>
        <hr className="my-6 border-gray-700 sm:mx-auto lg:my-8" />
        <div className="sm:flex sm:items-center sm:justify-between">
          <div className="text-sm text-gray-400 text-center sm:text-left">
            <span>© 2025 Vimtsire Protection™. All Rights Reserved.</span>
            <span className="block sm:inline sm:ml-2 mt-2 sm:mt-0">
              Developed by <a href="https://infinityguard.tech" target="_blank" rel="noopener noreferrer" className="hover:underline text-white font-medium">Infinityguard Technologies</a>.
            </span>
          </div>
          <div className="flex mt-4 sm:justify-center sm:mt-0 space-x-5 rtl:space-x-reverse justify-center">
            <a href="#" title="Visit our Facebook page" className="text-gray-400 hover:text-accent transition-transform transform hover:scale-125">
              <FaFacebook className="w-8 h-8" />
              <span className="sr-only">Facebook page</span>
            </a>
            <a href="#" title="Visit our Twitter page" className="text-gray-400 hover:text-accent transition-transform transform hover:scale-125">
              <FaTwitter className="w-8 h-8" />
              <span className="sr-only">Twitter page</span>
            </a>
            <a href="#" title="Visit our LinkedIn page" className="text-gray-400 hover:text-accent transition-transform transform hover:scale-125">
              <FaLinkedin className="w-8 h-8" />
              <span className="sr-only">LinkedIn page</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
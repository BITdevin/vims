import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../constants';

const ServicesPage: React.FC = () => {
  return (
    <div className="bg-white text-primary pt-24">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16" data-aos="fade-in">
          <h1 className="text-4xl font-extrabold text-primary mb-4">Our Security Capabilities</h1>
          <p className="text-lg text-secondary max-w-3xl mx-auto">
            We offer a comprehensive suite of security solutions, each delivered with the highest level of professionalism and expertise to ensure your complete protection nationwide.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <div 
              key={index}
              data-aos="fade-up"
              data-aos-delay={`${(index % 3) * 100}`}
              className="bg-surface border border-gray-200/50 rounded-lg shadow-lg p-8 flex flex-col items-center text-center transition-transform transform hover:-translate-y-2 h-full"
            >
              <div className="text-accent text-5xl mb-6">
                <service.icon />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">{service.title}</h3>
              <p className="text-secondary flex-grow mb-6">{service.description}</p>
              <Link to="/contact" className="mt-auto bg-accent text-white font-bold py-2 px-6 rounded-lg hover:bg-highlight transition-colors">
                Request Service
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
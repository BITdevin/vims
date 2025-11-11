import React from 'react';
import { TEAM_MEMBERS } from '../constants';
import { FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';

const AboutPage: React.FC = () => {
  return (
    <div className="bg-white text-primary pt-24">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16" data-aos="fade-in">
          <h1 className="text-4xl font-extrabold text-primary mb-4">About Vimtsire Protection Services</h1>
          <p className="text-lg text-secondary max-w-3xl mx-auto">
            Established with the aim of providing a unique service related to the security and protection of assets within all spheres of business, Vimtsire has become a nationally recognized shield across South Africa.
          </p>
        </div>

        {/* Mission and Vision Section */}
        <div className="grid md:grid-cols-2 gap-12 mb-20 items-center">
            <div className="order-2 md:order-1" data-aos="fade-right">
                <h2 className="text-3xl font-bold text-accent mb-4">Our Mission</h2>
                <p className="text-secondary mb-6">
                    Empowerment of our employees and stakeholders is our mission. This is achieved through continuous development and empowerment programs within the communities where we provide services, making a positive contribution to a safe, crime-free South Africa.
                </p>
                <h2 className="text-3xl font-bold text-accent mb-4">Our Business Philosophy</h2>
                <p className="text-secondary">
                    Our customers are of paramount importance and are the sole purpose of our business. The confidentiality of our customer is respected at all times. We strive for optimum performance, encouraging personal growth in our employees to provide quality services.
                </p>
            </div>
             <div className="order-1 md:order-2" data-aos="fade-left">
                <img src="media/team-meeting.webp" alt="Security team meeting" className="rounded-lg shadow-xl" />
            </div>
        </div>

        {/* Team Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-primary mb-12" data-aos="fade-up">Meet Our Leadership</h2>
          <div className="flex flex-wrap justify-center gap-8 items-stretch">
            {TEAM_MEMBERS.map((member, index) => (
              <div key={member.name} className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4" data-aos="fade-up" data-aos-delay={index * 100}>
                <div className="bg-surface border border-gray-200/50 p-6 rounded-lg shadow-lg text-center h-full flex flex-col transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
                  <img
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover flex-shrink-0"
                    src={member.imageUrl}
                    alt={member.name}
                  />
                  <h3 className="text-xl font-bold text-primary break-words">{member.name}</h3>
                  <p className="text-gold font-semibold mb-4">{member.role}</p>
                   <div className="mt-auto flex justify-center space-x-4">
                    <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-accent transition-colors transform hover:scale-110" aria-label={`${member.name} on LinkedIn`}>
                        <FaLinkedin className="w-6 h-6" />
                    </a>
                    <a href={member.social.twitter} target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-accent transition-colors transform hover:scale-110" aria-label={`${member.name} on Twitter`}>
                        <FaTwitter className="w-6 h-6" />
                    </a>
                    {member.social.email && (
                       <a href={member.social.email} className="text-secondary hover:text-accent transition-colors transform hover:scale-110" aria-label={`Email ${member.name}`}>
                           <FaEnvelope className="w-6 h-6" />
                       </a>
                    )}
                    </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Commitment Section */}
        <div className="bg-surface border border-gray-200/50 p-10 rounded-lg" data-aos="fade-in">
            <h2 className="text-3xl font-bold text-primary mb-6 text-center">Our Commitment</h2>
            <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
                <div>
                    <h3 className="text-xl font-bold text-accent mb-2">PSIRA Compliance</h3>
                    <p className="text-secondary">
                        We are fully compliant with the Private Security Industry Regulatory Authority (PSIRA), ensuring all our personnel meet the highest standards of training and conduct.
                    </p>
                </div>
                <div>
                    <h3 className="text-xl font-bold text-accent mb-2">BEE & Empowerment</h3>
                    <p className="text-secondary">
                        We advocate for the development of historically disadvantaged individuals as a priority, ensuring employment equity is achieved at all levels in line with ACT NO. 55 OF 1988.
                    </p>
                </div>
                <div>
                    <h3 className="text-xl font-bold text-accent mb-2">Social Responsibility</h3>
                    <p className="text-secondary">
                       We believe in ploughing back into the community, from adopting schools to sponsoring youth sports championships, to help take kids off the street and reduce crime.
                    </p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../constants';
import { FaShieldAlt, FaGlobeAfrica, FaUsers, FaArrowRight, FaStar, FaAward, FaQuoteLeft } from 'react-icons/fa';

// Helper hook to detect when an element is in the viewport
const useInView = (ref: React.RefObject<HTMLElement>, options: IntersectionObserverInit = {}) => {
    const [isInView, setIsInView] = useState(false);
    
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsInView(true);
                    observer.disconnect(); // Disconnect after it's visible to fire only once
                }
            },
            { threshold: 0.1, ...options }
        );

        const currentRef = ref.current;
        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, [ref, options]);

    return isInView;
};

// Reusable Counter component for animating numbers
interface CounterProps {
  end: number;
  duration?: number;
  suffix?: string;
}

const Counter: React.FC<CounterProps> = ({ end, duration = 2000, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref);

  useEffect(() => {
    if (isInView) {
      const startTime = Date.now();
      
      const frame = () => {
        const now = Date.now();
        const progress = Math.min(1, (now - startTime) / duration);
        // Ease-out function for a smoother animation
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(easedProgress * end);
        setCount(current);

        if (progress < 1) {
          requestAnimationFrame(frame);
        } else {
          setCount(end); // Ensure it finishes on the exact number
        }
      };
      
      requestAnimationFrame(frame);
    }
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};


const HomePage: React.FC = () => {
  const trustedByLogos = [
    { name: 'Gauteng Department of Health', logo: 'media/Health.jpeg' },
    { name: 'Johannesburg Zoo', logo: 'media/zoo.jpeg' },
    { name: 'City of Johannesburg', logo: 'media/City_of_Johannesburg_logo.svg' },
    { name: 'Rand Water', logo: 'media/Rand_Water_logo.svg.png' },
    { name: 'Eskom', logo: 'media/eskom.jpg' },
    { name: 'Tshwane University of Technology', logo: 'media/TUT.png' },
  ];
  
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-white text-center px-4">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('media/hero-bg-drones.webp')" }}
        ></div>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 max-w-5xl mx-auto">
          <h1 data-aos="fade-up" className="text-5xl md:text-7xl font-black text-white mb-3 drop-shadow-lg leading-tight">
            We Protect. We Serve
          </h1>
          <p data-aos="fade-up" data-aos-delay="100" className="text-2xl md:text-4xl font-semibold text-gold mb-6 drop-shadow-md">
            South Africa’s Shield for Over 25 Years.
          </p>
          <p data-aos="fade-up" data-aos-delay="200" className="text-lg md:text-xl max-w-3xl mx-auto mb-8 font-light text-gray-200 drop-shadow-md">
            Vimtsire deploys a professional, PSIRA-compliant force of elite specialists. From VIP protection and tactical support to drone intelligence, our integrated teams deliver decisive, accountable security solutions nationwide.
          </p>
          <div data-aos="fade-up" data-aos-delay="400" className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link
              to="/contact"
              className="bg-accent hover:bg-highlight text-white font-bold py-3 px-8 rounded-lg transition-transform transform hover:scale-105 flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              Request Immediate Quote <FaArrowRight />
            </Link>
            <Link
              to="/services"
              className="bg-white hover:bg-gray-200 text-primary font-bold py-3 px-8 rounded-lg transition-transform transform hover:scale-105 flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              View Our Capabilities
            </Link>
          </div>
        </div>
      </section>
      
      {/* Key Stats Section */}
      <section className="bg-surface py-16">
        <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
                <div data-aos="fade-up" className=" p-6 rounded-lg">
                    <FaAward className="text-accent text-5xl mx-auto mb-4" />
                    <h3 className="text-3xl font-bold text-primary">
                        <Counter end={25} suffix="+" />
                    </h3>
                    <p className="text-secondary">Years of Experience</p>
                </div>
                <div data-aos="fade-up" data-aos-delay="100" className=" p-6 rounded-lg">
                    <FaUsers className="text-accent text-5xl mx-auto mb-4" />
                    <h3 className="text-3xl font-bold text-primary">
                        <Counter end={500} suffix="+" />
                    </h3>
                    <p className="text-secondary">PSIRA-Certified Professionals</p>
                </div>
                <div data-aos="fade-up" data-aos-delay="200" className=" p-6 rounded-lg">
                    <FaGlobeAfrica className="text-accent text-5xl mx-auto mb-4" />
                    <h3 className="text-3xl font-bold text-primary">
                        <Counter end={9} />
                    </h3>
                    <p className="text-secondary">Provinces Covered Nationwide</p>
                </div>
                <div data-aos="fade-up" data-aos-delay="300" className=" p-6 rounded-lg">
                    <FaShieldAlt className="text-accent text-5xl mx-auto mb-4" />
                    <h3 className="text-3xl font-bold text-primary">24/7</h3>
                    <p className="text-secondary">Rapid Response Operations</p>
                </div>
            </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <div data-aos="fade-up">
            <h2 className="text-3xl font-bold text-primary mb-2">Our Core Capabilities</h2>
            <p className="text-secondary mb-12 max-w-2xl mx-auto">Providing a comprehensive range of security solutions tailored to corporate, government, and private clients.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.slice(0, 6).map((service, index) => (
              <div key={index} data-aos="fade-up" data-aos-delay={index * 100} className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-all transform hover:-translate-y-2 border border-gray-100">
                <div className="text-accent text-4xl mb-4 inline-block">
                  <service.icon />
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">{service.title}</h3>
                <p className="text-secondary">{service.description}</p>
              </div>
            ))}
          </div>
           <Link to="/services" data-aos="fade-up" data-aos-delay="300" className="mt-12 inline-block bg-accent text-white font-bold py-3 px-8 rounded-lg hover:bg-highlight transition-colors">
            Explore All Services
          </Link>
        </div>
      </section>
      
      {/* Show of Force Gallery Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
              Elite Readiness, Nationwide Reach
            </h2>
            <p className="text-gray-300 max-w-3xl mx-auto text-lg leading-relaxed mt-4">
              Our specialized tactical units, advanced technology, and coordinated teams stand ready for rapid deployment across all nine provinces.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Image 1: Fleet */}
            <div data-aos="zoom-in" className="overflow-hidden rounded-lg shadow-xl">
              <div className="group relative w-full h-72 overflow-hidden">
                <img
                  src="media/gallery-fleet.jpeg"
                  alt="Vimtsire vehicle fleet"
                  className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end p-4">
                  <h3 className="text-xl font-semibold text-white">Fleet & Deployment</h3>
                </div>
              </div>
            </div>
            
            {/* Image 2: Team */}
            <div data-aos="zoom-in" data-aos-delay="100" className="overflow-hidden rounded-lg shadow-xl">
              <div className="group relative w-full h-72 overflow-hidden">
                <img
                  src="media/special.jpeg"
                  alt="Vimtsire security team"
                  className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end p-4">
                  <h3 className="text-xl font-semibold text-white">Special Response Unit</h3>
                </div>
              </div>
            </div>

            {/* Image 3: Control Room */}
            <div data-aos="zoom-in" data-aos-delay="200" className="overflow-hidden rounded-lg shadow-xl">
              <div className="group relative w-full h-72 overflow-hidden">
                <img
                  src="media/gallery-control-room.jpeg"
                  alt="Vimtsire control room"
                  className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end p-4">
                  <h3 className="text-xl font-semibold text-white">Command & Control</h3>
                </div>
              </div>
            </div>

            {/* Image 4: K9 */}
            <div data-aos="zoom-in" data-aos-delay="300" className="overflow-hidden rounded-lg shadow-xl">
              <div className="group relative w-full h-72 overflow-hidden">
                <img
                  src="media/gallery-dog.jpeg"
                  alt="Vimtsire K9 unit"
                  className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end p-4">
                  <h3 className="text-xl font-semibold text-white">K9 Tactical Support</h3>
                </div>
              </div>
            </div>
            
            {/* Image 5: Mounted Unit */}
            <div data-aos="zoom-in" data-aos-delay="400" className="overflow-hidden rounded-lg shadow-xl">
              <div className="group relative w-full h-72 overflow-hidden">
                <img
                  src="media/gallery-horse.webp"
                  alt="Vimtsire mounted unit"
                  className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end p-4">
                  <h3 className="text-xl font-semibold text-white">Mounted Patrol Unit</h3>
                </div>
              </div>
            </div>

            {/* Image 6: Drone */}
            <div data-aos="zoom-in" data-aos-delay="500" className="overflow-hidden rounded-lg shadow-xl">
              <div className="group relative w-full h-72 overflow-hidden">
                <img
                  src="media/gallery-drone.webp"
                  alt="Vimtsire drone surveillance"
                  className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end p-4">
                  <h3 className="text-xl font-semibold text-white">Aerial Surveillance</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
        <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
                <h2 className="text-center text-3xl font-bold text-primary mb-10" data-aos="fade-up">Trusted By Industry Leaders & Government</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
                    {trustedByLogos.map((client, index) => (
                        <div key={client.name} className="flex justify-center" data-aos="fade-up" data-aos-delay={index * 100}>
                            <img src={client.logo} alt={client.name} className="h-32 w-auto object-contain" />
                        </div>
                    ))}
                </div>
            </div>
        </section>

      {/* Testimonial Section */}
      <section className="bg-surface py-20">
        <div className="container mx-auto px-4 text-center max-w-4xl">
            <div data-aos="fade-up" className="relative bg-white p-10 rounded-lg shadow-lg border border-gray-200/50">
                <FaQuoteLeft className="absolute top-4 left-6 text-6xl text-gray-200/50" style={{zIndex: 0}} />
                <div className="flex justify-center text-gold mb-4 text-2xl">
                    <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                </div>
                <blockquote className="text-2xl italic text-primary mb-6 relative z-10">
                    “Vimtsire delivered a fast, professional response during a critical incident — their coordination and discretion were exceptional.”
                </blockquote>
                <p className="font-semibold text-secondary relative z-10">Security Manager, Major Retailer (Gauteng)</p>
            </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
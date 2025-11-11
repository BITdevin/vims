
import React, { useState } from 'react';
import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from 'react-icons/fa';
import { SERVICES } from '../constants';


const ContactPage: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        service: '',
        message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const subject = `Service Inquiry: ${formData.service || 'General Inquiry'}`;
        const body = `
            Name: ${formData.name}
            Email: ${formData.email}
            Service of Interest: ${formData.service || 'N/A'}
            ---
            Message:
            ${formData.message}
        `.replace(/\s+/g, ' ').trim();

        const mailtoLink = `mailto:info@vimtsire.co.za?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.location.href = mailtoLink;

        const whatsappText = `New Inquiry Received from ${formData.name} for ${formData.service || 'General Inquiry'}.`;
        const whatsappLink = `https://wa.me/27827624030?text=${encodeURIComponent(whatsappText)}`;
        window.open(whatsappLink, '_blank');
    };

  return (
    <div className="bg-white text-primary pt-24">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16" data-aos="fade-in">
          <h1 className="text-4xl font-extrabold text-primary mb-4">Get in Touch</h1>
          <p className="text-lg text-secondary max-w-3xl mx-auto">
            Have a question or need a quote? Our team is ready to help 24/7. Fill out the form below or contact us directly.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-surface border border-gray-200/50 p-8 rounded-lg shadow-xl" data-aos="fade-right">
            <h2 className="text-2xl font-bold text-accent mb-6">Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <input type="text" name="name" placeholder="Your Name" onChange={handleChange} className="w-full p-3 border border-gray-300 bg-white text-primary rounded-lg focus:ring-accent focus:border-accent" required />
              <input type="email" name="email" placeholder="Your Email" onChange={handleChange} className="w-full p-3 border border-gray-300 bg-white text-primary rounded-lg focus:ring-accent focus:border-accent" required />
              <select name="service" onChange={handleChange} className="w-full p-3 border border-gray-300 bg-white text-primary rounded-lg focus:ring-accent focus:border-accent">
                <option value="">Select a service (optional)</option>
                {SERVICES.map(s => <option key={s.title} value={s.title}>{s.title}</option>)}
              </select>
              <textarea name="message" rows={5} placeholder="Your Message" onChange={handleChange} className="w-full p-3 border border-gray-300 bg-white text-primary rounded-lg focus:ring-accent focus:border-accent" required></textarea>
              <button type="submit" className="w-full bg-accent text-white font-bold py-3 rounded-lg hover:bg-highlight transition-colors">Submit Inquiry</button>
            </form>
          </div>
          <div>
            <div className="mb-8" data-aos="fade-left">
                <h3 className="text-2xl font-bold text-accent mb-4">Contact Details</h3>
                <div className="space-y-6 text-secondary">
                    <p className="flex items-start text-lg">
                        <FaMapMarkerAlt className="text-accent text-2xl mt-1 mr-4 flex-shrink-0" />
                        <span><strong>Address:</strong><br/>2 Constantia Avenue, Alan Manor, Johannesburg, South Africa</span>
                    </p>
                     <p className="flex items-center text-lg">
                        <FaEnvelope className="text-accent text-2xl mr-4 flex-shrink-0" />
                        <a href="mailto:info@vimtsire.co.za" className="hover:text-accent transition-colors"><strong>Email:</strong> info@vimtsire.co.za</a>
                    </p>
                     <p className="flex items-center text-lg">
                        <FaPhoneAlt className="text-accent text-2xl mr-4 flex-shrink-0" />
                        <a href="tel:0827624030" className="hover:text-accent transition-colors"><strong>24hr Control:</strong> 082 762 4030</a>
                    </p>
                </div>
                <a href="tel:0827624030" className="mt-6 inline-block md:hidden w-full text-center bg-highlight text-white font-bold py-3 rounded-lg hover:bg-accent transition-colors">
                    Call 24hr Control Line
                </a>
            </div>
            <div className="h-96 rounded-lg overflow-hidden shadow-xl" data-aos="fade-left" data-aos-delay="200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!m12!m3!1d3576.994966649666!2d27.97022097541907!3d-26.29462797702111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e9508cd6013a7c7%3A0x1d4642c86e08b1a3!2s2%20Constantia%20Ave%2C%20Alan%20Manor%2C%20Johannesburg%20South%2C%202091%2C%20South%20Africa!5e0!3m2!1sen!2sus!4v1716315024738!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(1)' }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
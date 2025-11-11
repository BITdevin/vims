import React, { useState } from 'react';
import { FaUser, FaCheckCircle, FaEnvelopeOpenText } from 'react-icons/fa';

const CareersPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    role: '',
    saIdNumber: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true); // Show the success/instruction screen

    const subject = `Job Application: ${formData.role}`;
    const body = `
      Good day,

      I would like to apply for the following role:
      
      Role Applied For: ${formData.role}
      SA ID Number: ${formData.saIdNumber}

      Please find my CV, a recent photo, and a copy of my ID attached to this email.

      Thank you for your consideration.
    `.replace(/^      /gm, '').trim();

    const mailtoLink = `mailto:info@vimtsire.co.za?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;

    const whatsappText = `New Job Application Received: Role: ${formData.role}, SA ID: ${formData.saIdNumber}. Applicant has been instructed to email documents.`;
    const whatsappLink = `https://wa.me/27827624030?text=${encodeURIComponent(whatsappText)}`;
    window.open(whatsappLink, '_blank');
  };

  const isFormValid = formData.role !== '' && /^\d{13}$/.test(formData.saIdNumber);

  return (
    <div className="bg-white text-primary pt-24 min-h-screen">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12" data-aos="fade-in">
          <h1 className="text-4xl font-extrabold text-primary mb-4">Join Our Elite Team</h1>
          <p className="text-lg text-secondary max-w-3xl mx-auto">
            We are looking for dedicated, PSIRA-certified professionals to join Vimtsire. Please complete the form below to start your application.
          </p>
        </div>

        <div className="max-w-2xl mx-auto bg-surface text-primary p-8 rounded-lg shadow-xl border border-gray-200/50" data-aos="fade-up">
          {submitted ? (
            <div className="text-center" data-aos="fade-in">
              <FaCheckCircle className="mx-auto text-6xl text-green-500 mb-4" />
              <h2 className="text-2xl font-bold mb-4 text-primary">Your Email Is Ready!</h2>
              <p className="text-secondary mb-4">
                We've opened your email client with the application details pre-filled.
              </p>
              <p className="font-semibold text-accent mb-6">
                IMPORTANT: Please remember to attach your CV, a recent photo, and a copy of your ID before sending the email.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ role: '', saIdNumber: '' });
                }}
                className="bg-accent text-white font-bold py-2 px-6 rounded-lg hover:bg-highlight transition-colors"
              >
                Start New Application
              </button>
            </div>
          ) : (
            <>
              <div className="flex justify-between items-center mb-8">
                <div className="text-center text-accent">
                  <FaUser className="mx-auto text-2xl mb-2" />
                  <p>Application Details</p>
                </div>
                <div className="flex-grow h-1 mx-4 rounded bg-gray-400"></div>
                <div className={`text-center transition-colors ${isFormValid ? 'text-accent' : 'text-gray-400'}`}>
                  <FaEnvelopeOpenText className="mx-auto text-2xl mb-2" />
                  <p>Submit</p>
                </div>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="role" className="block mb-1 font-semibold text-secondary">Choose Your Desired Role</label>
                  <select id="role" name="role" value={formData.role} onChange={handleChange} className="w-full p-3 border border-gray-300 bg-white text-primary rounded-lg focus:ring-accent focus:border-accent" required>
                    <option value="" disabled>Select a role...</option>
                    <option value="Armed Guard">Armed Guard</option>
                    <option value="Unarmed Guard">Unarmed Guard</option>
                    <option value="CCTV Operator">CCTV Operator</option>
                    <option value="Mobile Patrol Officer">Mobile Patrol Officer</option>
                    <option value="Control Room Operator">Control Room Operator</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="saIdNumber" className="block mb-1 font-semibold text-secondary">SA ID Number</label>
                  <input id="saIdNumber" type="text" name="saIdNumber" value={formData.saIdNumber} onChange={handleChange} className="w-full p-3 border border-gray-300 bg-white text-primary rounded-lg focus:ring-accent focus:border-accent" placeholder="Enter your 13-digit ID number" pattern="\\d{13}" maxLength={13} required />
                </div>
                
                <div className="text-right">
                  <button type="submit" disabled={!isFormValid} className="w-full sm:w-auto bg-accent text-white font-bold py-3 px-8 rounded-lg hover:bg-highlight transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed">
                    Proceed to Email
                  </button>
                </div>
                <p className="text-xs text-secondary text-center pt-2">
                  By clicking "Proceed to Email", your default email client will open with a pre-filled message. You will need to manually attach your documents.
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CareersPage;
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const PrivacyModal: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('privacyConsent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('privacyConsent', 'true');
    setIsVisible(false);
  };
  
  const handleReadPolicy = () => {
    setIsVisible(false);
  }

  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-end sm:items-center justify-center z-50 p-4">
      <div className="bg-white border border-gray-200 rounded-lg shadow-xl p-6 max-w-md w-full text-primary">
        <h3 className="text-xl font-bold text-accent mb-2">Our Commitment to Your Privacy</h3>
        <p className="text-sm text-secondary mb-6">
          This website uses cookies to ensure you get the best experience. By continuing to use our site, you acknowledge that you have read and understood our <Link to="/privacy" onClick={handleReadPolicy} className="underline hover:text-accent">Privacy Policy</Link>.
        </p>
        <div className="flex justify-end space-x-4">
          <button
            onClick={handleAccept}
            className="bg-accent text-white font-bold py-2 px-6 rounded-lg hover:bg-highlight transition-colors"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
};

export default PrivacyModal;
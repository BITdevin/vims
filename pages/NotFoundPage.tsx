import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
  const [countdown, setCountdown] = useState(5);
  const navigate = useNavigate();

  useEffect(() => {
    if (countdown === 0) {
      navigate('/');
      return;
    }

    const timer = setTimeout(() => {
      setCountdown(countdown - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown, navigate]);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-white text-primary text-center px-4">
      <h1 className="text-6xl font-extrabold text-accent mb-4">404</h1>
      <h2 className="text-3xl font-bold mb-4">PAGE NOT SECURED</h2>
      <p className="text-lg mb-8 max-w-md text-secondary">
        The page you are looking for doesn't exist or has been moved. We are redirecting you safely back to home base.
      </p>
      <div className="text-2xl mb-8 font-mono text-accent">
        Redirecting in {countdown}...
      </div>
      <Link
        to="/"
        className="bg-accent hover:bg-highlight text-white font-bold py-3 px-8 rounded-lg transition-transform transform hover:scale-105"
      >
        Return to Home Base
      </Link>
    </div>
  );
};

export default NotFoundPage;
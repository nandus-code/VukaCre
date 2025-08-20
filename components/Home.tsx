import React from 'react';
import { logoBase64 } from '../assets/logo';
import Button from './common/Button';

interface HomeProps {
  onStart: () => void;
}

const Home: React.FC<HomeProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-dark-bg flex flex-col items-center justify-center text-center p-4 font-sans">
      <img src={logoBase64} alt="Vuka Logo" className="w-24 h-24 mb-6" />
      <h1 className="text-5xl font-extrabold text-white mb-3">
        Welcome to <span className="text-brand-primary">Vuka Create</span>
      </h1>
      <p className="text-lg text-dark-text-secondary max-w-2xl mb-6">
        The all-in-one platform to take your short-form series from a spark of an idea to a full season, ready for distribution.
      </p>
      <h2 className="text-3xl font-bold text-brand-accent mb-10">Own your story.</h2>
      <Button onClick={onStart} variant="primary" className="px-10 py-4 text-lg font-bold">
        Get Started
      </Button>
    </div>
  );
};

export default Home;

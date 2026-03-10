import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ResultPage = () => {
  const [result, setResult] = useState(null);
  const [animate, setAnimate] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const guessResult = localStorage.getItem('guessResult');
    setResult(guessResult);
    
    // Trigger animation
    setAnimate(true);
    setTimeout(() => setAnimate(false), 500);
  }, []);

  const handleRestart = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className={`text-center ${animate ? 'animate-shake' : ''}`}>
        <div className={`mb-8 p-12 rounded-lg ${animate ? 'animate-flash' : ''}`}>
          {result === 'correct' ? (
            <>
              <h1 className="stencil-text text-5xl md:text-7xl font-bold text-red-600 mb-4">
                IMPOSTER
              </h1>
              <h2 className="stencil-text text-4xl md:text-6xl font-bold text-white">
                ELIMINATED
              </h2>
            </>
          ) : (
            <>
              <h1 className="stencil-text text-5xl md:text-7xl font-bold text-red-600 mb-4">
                INVESTIGATORS
              </h1>
              <h2 className="stencil-text text-4xl md:text-6xl font-bold text-white">
                ELIMINATED
              </h2>
            </>
          )}
        </div>
        
        <button
          onClick={handleRestart}
          className="px-12 py-4 bg-red-600 text-white text-xl font-bold rounded-lg
                   hover:bg-red-700 transition-all duration-300 transform hover:scale-105"
        >
          PLAY AGAIN
        </button>
      </div>
    </div>
  );
};

export default ResultPage;
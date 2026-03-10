import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RevolverBoard from '../components/RevolverBoard';

const GuessPage = () => {
  const [humanSlot, setHumanSlot] = useState(null);
  const navigate = useNavigate();
  const slots = [1, 2, 3, 4, 5, 6];

  useEffect(() => {
    // Generate random human slot (1-6)
    const randomSlot = Math.floor(Math.random() * 6) + 1;
    setHumanSlot(randomSlot);
    localStorage.setItem('humanSlot', randomSlot.toString());
  }, []);

  const handleSlotClick = (slotIndex) => {
    const guessedSlot = slotIndex + 1;
    const isCorrect = guessedSlot === humanSlot;
    
    localStorage.setItem('guessResult', isCorrect ? 'correct' : 'incorrect');
    navigate('/result');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <h1 className="stencil-text text-4xl font-bold mb-4">MAKE YOUR GUESS</h1>
      <p className="text-gray-400 mb-8">Select which compartment contains the human</p>
      
      {humanSlot && (
        <RevolverBoard
          slots={slots}
          onSlotClick={handleSlotClick}
          visitedSlots={[]}
        />
      )}
    </div>
  );
};

export default GuessPage;
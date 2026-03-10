import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RevolverBoard from '../components/RevolverBoard';

const InvestigatorDashboard = () => {
  const [visitedSlots, setVisitedSlots] = useState([]);
  const navigate = useNavigate();
  
  const slots = [1, 2, 3, 4, 5, 6];

  useEffect(() => {
    // Load visited slots from localStorage
    const saved = localStorage.getItem('visitedSlots');
    if (saved) {
      setVisitedSlots(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    // Save visited slots to localStorage
    localStorage.setItem('visitedSlots', JSON.stringify(visitedSlots));
    
    // Check if all slots are visited
    if (visitedSlots.length === 6) {
      navigate('/guess');
    }
  }, [visitedSlots, navigate]);

  const handleSlotClick = (slotIndex) => {
    if (!visitedSlots.includes(slotIndex)) {
      navigate(`/chat/${slotIndex + 1}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <h1 className="stencil-text text-4xl font-bold mb-8">INVESTIGATOR DASHBOARD</h1>
      <p className="text-gray-400 mb-8">Visited {visitedSlots.length}/6 compartments</p>
      
      <RevolverBoard
        slots={slots}
        onSlotClick={handleSlotClick}
        visitedSlots={visitedSlots}
      />
      
      <div className="mt-8 flex gap-4">
        {visitedSlots.map((slotIndex) => (
          <div key={slotIndex} className="w-3 h-3 bg-gray-600 rounded-full"></div>
        ))}
        {Array(6 - visitedSlots.length).fill(0).map((_, i) => (
          <div key={i} className="w-3 h-3 border border-gray-600 rounded-full"></div>
        ))}
      </div>
    </div>
  );
};

export default InvestigatorDashboard;
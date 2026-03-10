import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ChatBox from '../components/ChatBox';
import InputBar from '../components/InputBar';

const ImposterDashboard = () => {
  const [imposterSlot, setImposterSlot] = useState(null);
  const [activeSlot, setActiveSlot] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputEnabled, setInputEnabled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Randomly assign imposter slot
    const slot = Math.floor(Math.random() * 6) + 1;
    setImposterSlot(slot);
    
    // Load conversation history
    const visitedSlots = JSON.parse(localStorage.getItem('visitedSlots') || '[]');
    if (visitedSlots.length > 0) {
      setActiveSlot(visitedSlots[visitedSlots.length - 1] + 1);
    }
  }, []);

  useEffect(() => {
    // Check if imposter's slot is active
    if (activeSlot === imposterSlot) {
      setInputEnabled(true);
    } else {
      setInputEnabled(false);
    }
  }, [activeSlot, imposterSlot]);

  const handleSendMessage = (message) => {
    setMessages(prev => [...prev, { text: message, isBot: false }]);
    
    // Simulate response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        text: "Message intercepted by investigator...", 
        isBot: true 
      }]);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col p-4 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h1 className="stencil-text text-3xl font-bold">IMPOSTER DASHBOARD</h1>
        <div className="text-right">
          <p className="text-red-600">Your slot: Compartment {imposterSlot}</p>
          <p className="text-sm text-gray-400">Active: Compartment {activeSlot || 'None'}</p>
        </div>
      </div>
      
      <div className="bg-gray-900 p-4 rounded-lg mb-4">
        <h2 className="text-xl font-bold mb-2">Conversation Monitor</h2>
        <p className="text-sm text-gray-400 mb-4">
          {inputEnabled 
            ? "Your slot is active! You can now send messages." 
            : "Waiting for investigator to open your compartment..."}
        </p>
      </div>
      
      <ChatBox messages={messages} loading={false} />
      <InputBar onSendMessage={handleSendMessage} disabled={!inputEnabled} />
      
      <button
        onClick={() => navigate('/')}
        className="mt-4 px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors"
      >
        Exit to Menu
      </button>
    </div>
  );
};

export default ImposterDashboard;
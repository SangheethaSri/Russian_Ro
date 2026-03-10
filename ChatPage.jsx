import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ChatBox from '../components/ChatBox';
import InputBar from '../components/InputBar';

const mockResponses = [
  "I'm just a bot following protocols.",
  "The investigator seems suspicious.",
  "Have you checked compartment 4?",
  "I don't have that information.",
  "Processing your request...",
  "All systems nominal.",
  "Error: Unable to process.",
  "The human must be among us.",
  "I am not the imposter.",
  "Trust your instincts."
];

const ChatPage = () => {
  const { slotId } = useParams();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Add initial bot message
    const timer = setTimeout(() => {
      setMessages([
        {
          text: `You've entered compartment ${slotId}. What would you like to know?`,
          isBot: true
        }
      ]);
    }, 500);

    return () => clearTimeout(timer);
  }, [slotId]);

  const handleSendMessage = (message) => {
    // Add user message
    setMessages(prev => [...prev, { text: message, isBot: false }]);
    setLoading(true);

    // Simulate bot response
    setTimeout(() => {
      const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)];
      setMessages(prev => [...prev, { text: randomResponse, isBot: true }]);
      setLoading(false);
    }, 1500);
  };

  const handleReturn = () => {
    // Mark slot as visited
    const visitedSlots = JSON.parse(localStorage.getItem('visitedSlots') || '[]');
    const slotIndex = parseInt(slotId) - 1;
    
    if (!visitedSlots.includes(slotIndex)) {
      visitedSlots.push(slotIndex);
      localStorage.setItem('visitedSlots', JSON.stringify(visitedSlots));
    }
    
    navigate('/investigator');
  };

  return (
    <div className="min-h-screen flex flex-col p-4 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h1 className="stencil-text text-3xl font-bold">Compartment {slotId}</h1>
        <button
          onClick={handleReturn}
          className="px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors"
        >
          Return to Board
        </button>
      </div>
      
      <ChatBox messages={messages} loading={loading} />
      <InputBar onSendMessage={handleSendMessage} disabled={false} />
    </div>
  );
};

export default ChatPage;
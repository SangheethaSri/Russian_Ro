import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const JoinRoom = () => {
  const [roomCode, setRoomCode] = useState('');
  const navigate = useNavigate();

  const handleJoin = (e) => {
    e.preventDefault();
    if (roomCode.trim()) {
      navigate('/role');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <h1 className="stencil-text text-4xl font-bold text-center mb-8">Enter Room Code</h1>
        
        <form onSubmit={handleJoin} className="space-y-6">
          <input
            type="text"
            value={roomCode}
            onChange={(e) => setRoomCode(e.target.value)}
            placeholder="Enter 6-digit code"
            maxLength={6}
            className="w-full bg-gray-900 text-white text-center text-2xl tracking-[0.5em] px-4 py-4 rounded-lg border-2 border-white focus:border-red-600 focus:outline-none transition-colors"
          />
          
          <button
            type="submit"
            disabled={!roomCode.trim()}
            className="w-full px-8 py-4 bg-red-600 text-white text-xl font-bold rounded-lg
                     hover:bg-red-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Join Room
          </button>
        </form>
      </div>
    </div>
  );
};

export default JoinRoom;
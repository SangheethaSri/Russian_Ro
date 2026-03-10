import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import JoinRoom from './pages/JoinRoom';
import RoleSelect from './pages/RoleSelect';
import InvestigatorDashboard from './pages/InvestigatorDashboard';
import ChatPage from './pages/ChatPage';
import GuessPage from './pages/GuessPage';
import ResultPage from './pages/ResultPage';
import ImposterDashboard from './pages/ImposterDashboard';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black text-white">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/join" element={<JoinRoom />} />
          <Route path="/role" element={<RoleSelect />} />
          <Route path="/investigator" element={<InvestigatorDashboard />} />
          <Route path="/chat/:slotId" element={<ChatPage />} />
          <Route path="/guess" element={<GuessPage />} />
          <Route path="/result" element={<ResultPage />} />
          <Route path="/imposter" element={<ImposterDashboard />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
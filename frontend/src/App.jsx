import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import BackgroundBlobs from './components/BackgroundBlobs';
import { useAuth } from './context/AuthContext';

// Pages
import Home from './pages/Home';
import BattleArena from './pages/BattleArena';
import Leaderboard from './pages/Leaderboard';
import History from './pages/History';
import Settings from './pages/Settings';
import Login from './pages/Login';
import Solution from './pages/Solution';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) return null;
  if (!isAuthenticated) return <Navigate to="/login" />;
  
  return children;
};

const App = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Router>
      <div className="flex w-screen h-screen bg-chinese-black text-antique-brass overflow-hidden font-outfit selection:bg-antique-brass/30">
        <BackgroundBlobs />
        
        {/* Sidebar - Only show if authenticated */}
        {isAuthenticated && <Sidebar />}

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          {isAuthenticated && <Navbar />}

          <div className="flex-1 relative overflow-hidden flex flex-col">
            <Routes>
              <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/" />} />
              
              <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
              <Route path="/battle" element={<ProtectedRoute><BattleArena /></ProtectedRoute>} />
              <Route path="/solution" element={<ProtectedRoute><Solution /></ProtectedRoute>} />
              <Route path="/leaderboard" element={<ProtectedRoute><Leaderboard /></ProtectedRoute>} />
              <Route path="/history" element={<ProtectedRoute><History /></ProtectedRoute>} />
              <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
              
              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
};

export default App;

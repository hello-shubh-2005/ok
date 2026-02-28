import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { Toaster } from 'react-hot-toast';
import './index.css';

// Pages
import LandingPage from './pages/LandingPage';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

// Interview Pages
import InterviewList from './pages/Interview/InterviewList';
import InterviewSession from './pages/Interview/InterviewSession';
import InterviewResults from './pages/Interview/InterviewResults';

// Features
import AptitudeHome from './pages/aptitude/AptitudeHome';
import AptitudePractice from './pages/aptitude/AptitudePractice';
import GamesHome from './pages/games/GamesHome';
import GamePlay from './pages/games/GamePlay';
import ResumeBuilder from './pages/resume/ResumeBuilder';
import ResumeList from './pages/resume/ResumeList';
import SoftSkills from './pages/SoftSkills';
import HRCoach from './pages/HRCoach';
import Analytics from './pages/Analytics';
import PlacementDrives from './pages/PlacementDrives';
import DreamCompany from './pages/DreamCompany';
import TimeMachine from './pages/TimeMachine';
import Resources from './pages/Resources';

// Layouts/Auth
import MainLayout from './components/layouts/MainLayout';
import ProtectedRoute from './components/auth/ProtectedRoute';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Toaster position="top-right" />
        <Routes>
          {/* Public Routes */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/home" element={<Home />} />
            <Route path="/resources" element={<Resources />} />
          </Route>

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Dashboard/Features */}
          <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/settings" element={<Settings />} />

              {/* Interviews */}
              <Route path="/interviews" element={<InterviewList />} />
              <Route path="/interviews/:id" element={<InterviewSession />} />
              <Route path="/interviews/:id/results" element={<InterviewResults />} />

              {/* Resume */}
              <Route path="/resume" element={<ResumeList />} />
              <Route path="/resume/create" element={<ResumeBuilder />} />
              <Route path="/resume/:id" element={<ResumeBuilder />} />

              {/* Other Features */}
              <Route path="/aptitude" element={<AptitudeHome />} />
              <Route path="/aptitude/:category" element={<AptitudePractice />} />
              <Route path="/games" element={<GamesHome />} />
              <Route path="/games/:id" element={<GamePlay />} />
              <Route path="/softskills" element={<SoftSkills />} />
              <Route path="/hrcoach" element={<HRCoach />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/placement-drives" element={<PlacementDrives />} />
              <Route path="/dream-company" element={<DreamCompany />} />
              <Route path="/time-machine" element={<TimeMachine />} />
            </Route>
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
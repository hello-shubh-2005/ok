import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useAuthStore } from './stores/authStore';
import useAuth from './hooks/useAuth';
import Toaster from 'react-hot-toast';

// Layouts
import MainLayout from './components/layouts/MainLayout';
import AuthLayout from './components/layouts/AuthLayout';
import ProtectedRoute from './components/auth/ProtectedRoute';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

// Interview Pages
import InterviewsList from './pages/Interview/InterviewsList';
import CreateInterview from './pages/Interview/CreateInterview';
import InterviewSession from './pages/Interview/InterviewSession';
import InterviewResults from './pages/Interview/InterviewResults';

// Aptitude Pages
import AptitudeHome from './pages/aptitude/AptitudeHome';
import AptitudePractice from './pages/aptitude/AptitudePractice';
import AptitudeResults from './pages/aptitude/AptitudeResults';

// Games Pages
import GamesHome from './pages/games/GamesHome';
import GamePlay from './pages/games/GamePlay';

// Resume Pages
import ResumeBuilder from './pages/resume/ResumeBuilder';
import ResumeList from './pages/resume/ResumeList';

// Other Pages
import SoftSkills from './pages/SoftSkills';
import HRCoach from './pages/HRCoach';
import Analytics from './pages/Analytics';
import PlacementDrives from './pages/PlacementDrives';
import DreamCompany from './pages/DreamCompany';
import TimeMachine from './pages/TimeMachine';
import Resources from './pages/Resources';

// Error Pages
import NotFound from './pages/NotFound';
import ServerError from './pages/ServerError';

// Global Styles
import './styles/globals.css';
import './styles/responsive.css';

function App() {
  const { fetchProfile } = useAuth();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    // Fetch user profile if authenticated
    if (isAuthenticated) {
      fetchProfile();
    }
  }, [isAuthenticated, fetchProfile]);

  return (
    <Router>
      <Toaster
        position="top-right"
        reverseOrder={false}
        gutter={8}
        toastOptions={{
          duration: 4000,
          style: {
            background: 'white',
            color: '#111827',
          },
        }}
      />

      <Routes>
        {/* Auth Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* Public Routes */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/resources" element={<Resources />} />
        </Route>

        {/* Protected Routes */}
        <Route
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          {/* Dashboard */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />

          {/* Interviews */}
          <Route path="/interviews" element={<InterviewsList />} />
          <Route path="/interviews/create" element={<CreateInterview />} />
          <Route path="/interviews/:interviewId" element={<InterviewSession />} />
          <Route path="/interviews/:interviewId/results" element={<InterviewResults />} />

          {/* Aptitude */}
          <Route path="/aptitude" element={<AptitudeHome />} />
          <Route path="/aptitude/:category" element={<AptitudePractice />} />
          <Route path="/aptitude/:category/results" element={<AptitudeResults />} />

          {/* Games */}
          <Route path="/games" element={<GamesHome />} />
          <Route path="/games/:gameId" element={<GamePlay />} />

          {/* Resume */}
          <Route path="/resume" element={<ResumeList />} />
          <Route path="/resume/create" element={<ResumeBuilder />} />
          <Route path="/resume/:resumeId" element={<ResumeBuilder />} />

          {/* Other Features */}
          <Route path="/softskills" element={<SoftSkills />} />
          <Route path="/hrcoach" element={<HRCoach />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/placement-drives" element={<PlacementDrives />} />
          <Route path="/dream-company" element={<DreamCompany />} />
          <Route path="/time-machine" element={<TimeMachine />} />
           <Route path="/resources" element={<Resources />} />
        </Route>

        {/* Error Routes */}
        <Route path="/error" element={<ServerError />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
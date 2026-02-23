import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/common/Navbar';
import Sidebar from './components/common/Sidebar';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import InterviewList from './pages/Interview/InterviewList';
import CreateInterview from './pages/Interview/CreateInterview';
import InterviewSession from './pages/Interview/InterviewSession';
import Practice from './pages/Practice/Practice';
import ResumeBuilder from './pages/ResumeBuilder';
import Analytics from './pages/Analytics';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';
import ProtectedRoute from './components/common/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import { useAuthStore } from './store/authStore';

function App() {
  const { isAuthenticated } = useAuthStore();

  return (
    <Router>
      <AuthProvider>
        <Toaster position="top-right" />
        <div className="flex min-h-screen bg-light">
          {isAuthenticated && <Sidebar />}
          <div className="flex-1 flex flex-col">
            {isAuthenticated && <Navbar />}
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                
                {/* Protected Routes */}
                <Route element={<ProtectedRoute />}>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/interviews" element={<InterviewList />} />
                  <Route path="/interviews/create" element={<CreateInterview />} />
                  <Route path="/interviews/:id" element={<InterviewSession />} />
                  <Route path="/practice" element={<Practice />} />
                  <Route path="/resume" element={<ResumeBuilder />} />
                  <Route path="/analytics" element={<Analytics />} />
                  <Route path="/profile" element={<Profile />} />
                </Route>

                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
          </div>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
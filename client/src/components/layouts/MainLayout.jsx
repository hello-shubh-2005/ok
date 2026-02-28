import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../Navbar';
import Sidebar from '../common/Sidebar';
import Footer from '../common/Footer';
import AIChatbot from '../chatbot/AIChatbot';
import { useAuthStore } from '../../stores/authStore';

const MainLayout = () => {
  const location = useLocation();
  const { isAuthenticated } = useAuthStore();
  const isLanding = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#000c14] transition-colors duration-500">
      <Navbar />
      <div className={`flex flex-1 ${!isLanding ? 'pt-16' : ''}`}>
        {isAuthenticated && !isLanding && <Sidebar />}
        <main className="flex-1 min-h-[calc(100vh-64px)]">
          <Outlet />
        </main>
      </div>
      {!isLanding && <Footer />}
      {isLanding && <Footer />}
      <AIChatbot />
    </div>
  );
};

export default MainLayout;
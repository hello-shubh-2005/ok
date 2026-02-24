import { Outlet } from 'react-router-dom';
import Navbar from '../common/Navbar';
import Sidebar from '../common/Sidebar';
import Footer from '../common/Footer';
import { useUIStore } from '../../stores/uiStore';
import '../../styles/layouts/main-layout.css';

const MainLayout = () => {
  const { sidebarOpen } = useUIStore();

  return (
    <div className="main-layout">
      <Navbar />
      <div className="main-layout-wrapper">
        <Sidebar />
        <main className={`main-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default MainLayout;
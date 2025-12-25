import { useState } from 'react';
import Sidebar from '../components/shared/Sidebar';
import Topbar from '../components/shared/Topbar';
import { Outlet } from 'react-router-dom';


const Layout = () => {
  const [isOpen, setIsOpen] = useState(true);
  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <div className="d-flex">
      <Sidebar isOpen={isOpen} toggleSidebar={toggleSidebar} />
      <div className="main-content flex-grow-1">
        <Topbar toggleSidebar={toggleSidebar} />
        <div>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Layout;

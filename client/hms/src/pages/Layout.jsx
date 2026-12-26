import { Outlet } from 'react-router-dom';
import SidebarNavigation from './SidebarNavigation';

import './Layout.css';

export default function Layout() {

  return (

      <div className="app-container">

          {/* Fixed Left Sidebar */}
          <SidebarNavigation />

          {/* Right Wrapper Container */}
          <div className="main-wrapper">

              {/* Dynamic Page Content View */}
              <main className="main-content">
              <Outlet />
              </main>

          </div>

      </div>

  );
}

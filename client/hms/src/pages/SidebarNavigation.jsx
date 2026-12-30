
import { NavLink } from 'react-router-dom';
import './SidebarNavigation.css';

export default function SidebarNavigation() {
  const navItems = [
    { name: 'Add Treatment', to: 'add-treatment' },
    { name: 'Delete/Edit Treatment', to: 'delete-treatment' },
    { name: 'Add Doctor', to: 'add-doctor' },
    { name: 'Delete/Edit Doctor', to: 'delete-doctor' },
    { name: 'Add Blog', to: 'add-blog' },
    { name: 'Delete/Edit Blog', to: 'delete-blog' }
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo ms-5 mt-3">
        <img src='/logo1.png' alt='CareLife' />
      </div>
      
      <nav className="sidebar-nav">
        <ul>
          {navItems.map((item, index) => (
            <li key={index}>
              <NavLink 
                to={item.to} 
                className='nav-link'
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-text">{item.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}


import { NavLink } from 'react-router-dom';
import './TopMenu.css';
import { useAuth } from '../context/AuthContext';

const TopMenu = () => {

    const { token,logout } = useAuth();

    return (
    
        <>

            {/* Sticky Top Header Bar */}
            <header className="top-header">

            <div>
                <img src='/logo2.png' alt='SurgyLife' />
            </div>

            {/* New Horizontal Menu Section */}
            <nav className="header-menu">
                <ul>
                <li>
                    <NavLink
                    to="/" 
                    className={({ isActive }) => isActive ? 'menu-link active' : 'menu-link'}
                    >
                    Home
                    </NavLink>
                </li>
                <li>
                    <NavLink 
                    to="/about-us" 
                    className={({ isActive }) => isActive ? 'menu-link active' : 'menu-link'}
                    >
                    About Us
                    </NavLink>
                </li>
                <li>
                    <NavLink 
                    to="/treatments" 
                    className={({ isActive }) => isActive ? 'menu-link active' : 'menu-link'}
                    >
                    Treatments
                    </NavLink>
                </li>
                <li>
                    <NavLink 
                    to="/book-appointment" 
                    className={({ isActive }) => isActive ? 'menu-link active' : 'menu-link'}
                    >
                    Book Appointment
                    </NavLink>
                </li>
                <li>
                    <NavLink 
                    to="/blog" 
                    className={({ isActive }) => isActive ? 'menu-link active' : 'menu-link'}
                    >
                    Blog
                    </NavLink>
                </li>
                <li>
                    <NavLink 
                    to="/contact-us" 
                    className={({ isActive }) => isActive ? 'menu-link active' : 'menu-link'}
                    >
                    Contact Us
                    </NavLink>
                </li>
                </ul>

                {
                    token ?
                        <div className='logoutBtn mt-2'><button onClick={logout} className='btn btn-dark'>Logout</button></div>
                        
                        : ''
                }

            </nav>
            
            </header>

        </>
    
    )

}

export default TopMenu;


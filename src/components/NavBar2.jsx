import { NavLink } from 'react-router-dom';
import '../styles/NavBar2.css';

function NavBar2() {
    return (
        <nav className="navbar">
            <ul className="nav-links">
                <li>
                    <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')}>
                        Accueil
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/weather" className={({ isActive }) => (isActive ? 'active' : '')}>
                        Weather
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>
                        À propos
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/auth" className={({ isActive }) => (isActive ? 'active' : '')}>
                        Se connecter
                    </NavLink>
                </li>
            </ul>
        </nav>
    );
}

export default NavBar2;
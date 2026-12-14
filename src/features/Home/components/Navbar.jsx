import { useState } from 'react';
import { Link } from 'react-router';
import logo from '../../../assets/logo.png';
import useHomeAuth from '../Hooks/useHomeAuth';
import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isAuthenticated, isLoggingOut, handleLogout } = useHomeAuth();

  const closeMenu = () => setMenuOpen(false);

  const onLogoutClick = () => {
    closeMenu();
    handleLogout();
  };

  return (
    <header className="navbar">
      <div className={`container ${menuOpen ? 'menu-open' : ''}`}>
        <div className="logo">
          <a href="#hero" onClick={closeMenu}>
            <img src={logo} alt="Shater Logo" />
          </a>
          <button
            type="button"
            className="menu-btn"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
          >
            <i className={`fa-solid ${menuOpen ? 'fa-xmark' : 'fa-bars'} menu-icon`}></i>
          </button>
        </div>

        <nav>
          <ul>
            <li>
              <a href="#hero" onClick={closeMenu}>
                Home
              </a>
            </li>
            <li>
              <a href="#about" onClick={closeMenu}>
                About Us
              </a>
            </li>
            <li>
              <a href="#how-it-works" onClick={closeMenu}>
                How It Works
              </a>
            </li>
            <li>
              <a href="#contact" onClick={closeMenu}>
                Contact Us
              </a>
            </li>
          </ul>
        </nav>

        <div className="actions">
          {isAuthenticated ? (
            <>
              <Link className="start-btn" to="/dashboard" onClick={closeMenu}>
                Dashboard
              </Link>
              <button
                type="button"
                onClick={onLogoutClick}
                disabled={isLoggingOut}
                style={{ background: 'none', border: 'none', cursor: 'pointer', font: 'inherit', color: 'white' }}
              >
                {isLoggingOut ? 'Logging out...' : 'Logout'}
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={closeMenu}>
                Login
              </Link>
              <Link className="start-btn" to="/signup" onClick={closeMenu}>
                Start Learning
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './navbar.css';  // Custom styles

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { to: '/', label: 'Cars' },
    { to: '/services', label: 'Services' },
    { to: '/service-records', label: 'Service Records' },
    { to: '/payments', label: 'Payments' },
    { to: '/reports', label: 'Reports' },
  ];

  const closeMenus = () => {
    setIsOpen(false);
    setUserMenuOpen(false);
  };

  return (
    <nav className={`navbar fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'navbar-scrolled' : ''}`}>
      {/* Desktop Navbar */}
      <div className="navbar-container">
        <div className="navbar-content">
          {/* Logo */}
          <Link to="/" className="navbar-logo" onClick={closeMenus}>
            <span className="logo-text">🚗 CRMS</span>
          </Link>

          {/* Desktop Links */}
          <div className="navbar-links">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`nav-link ${location.pathname === link.to ? 'nav-link-active' : ''}`}
                onClick={closeMenus}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Search Bar (Desktop) */}
          <div className="navbar-search">
            <input 
              type="text" 
              placeholder="Search vehicles..." 
              className="search-input"
            />
          </div>

          {/* Right Side - Auth/User */}
          <div className="navbar-right">
            {user ? (
              <div className="user-section">
                <button className="user-avatar" onClick={() => setUserMenuOpen(!userMenuOpen)}>
                  <span className="avatar-text">{user.id?.slice(0,2)?.toUpperCase() || 'U'}</span>
                </button>
                {userMenuOpen && (
                  <div className="user-dropdown">
                    <Link to="/profile" className="dropdown-item" onClick={closeMenus}>Profile</Link>
                    <Link to="/settings" className="dropdown-item" onClick={closeMenus}>Settings</Link>
                    <button className="logout-btn dropdown-item" onClick={() => { logout(); closeMenus(); }}>
                      🚪 Logout
                    </button>
                  </div>
                )}
                <button className="logout-btn-mobile" onClick={() => { logout(); closeMenus(); }}>
                  🚪 Logout
                </button>
              </div>
            ) : (
              <>
                <Link to="/login" className="auth-btn auth-btn-primary" onClick={closeMenus}>
                  Login
                </Link>
                <Link to="/register" className="auth-btn auth-btn-secondary" onClick={closeMenus}>
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
            <span className={`hamburger-line ${isOpen ? 'open' : ''}`} />
            <span className={`hamburger-line ${isOpen ? 'open' : ''}`} />
            <span className={`hamburger-line ${isOpen ? 'open' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu ${isOpen ? 'open' : ''}`} onClick={closeMenus}>
        <div className="mobile-menu-content" onClick={e => e.stopPropagation()}>
          <div className="mobile-menu-header">
            <Link to="/" className="navbar-logo" onClick={closeMenus}>
              <span className="logo-text">🚗 CRMS</span>
            </Link>
            <button className="mobile-close-btn" onClick={closeMenus}>×</button>
          </div>
          
          <div className="mobile-nav-links">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`mobile-nav-link ${location.pathname === link.to ? 'active' : ''}`}
                onClick={closeMenus}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="mobile-auth">
            {user ? (
              <div className="mobile-user">
                <div className="user-info">
                  <div className="user-avatar-small">{user.id?.slice(0,2)?.toUpperCase()}</div>
                  <div>Welcome, {user.id}</div>
                </div>
                <button className="logout-btn" onClick={() => { logout(); closeMenus(); }}>
                  Logout
                </button>
              </div>
            ) : (
              <>
                <Link to="/login" className="mobile-auth-btn" onClick={closeMenus}>Login</Link>
                <Link to="/register" className="mobile-auth-btn primary" onClick={closeMenus}>Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

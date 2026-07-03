import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Home, Search, Users, PlusCircle, MessageSquare, LayoutDashboard, User, LogOut, Sun, Moon, Menu, X, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import './Navbar.css';

const NAV_LINKS = [
  { to: '/listings', label: 'Find Rooms', icon: Search },
  { to: '/flatmates', label: 'Find Flatmates', icon: Users },
  { to: '/post-listing', label: 'Post Listing', icon: PlusCircle },
];

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const { theme, toggleTheme, isDark } = useTheme();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
    setDropdownOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner container">
        {/* Logo */}
        <Link to="/" className="navbar__logo">
          <div className="navbar__logo-icon">
            <Sparkles size={18} />
          </div>
          <span className="navbar__logo-text">
            Room<span className="gradient-text">Match</span>
            <span className="navbar__logo-ai">AI</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="navbar__links hide-mobile">
          {NAV_LINKS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`}
            >
              <Icon size={15} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="navbar__actions">
          {/* Theme toggle */}
          <button
            id="theme-toggle"
            className="btn btn-icon btn-ghost navbar__icon-btn"
            onClick={toggleTheme}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {isAuthenticated ? (
            <>
              <Link to="/chat" className="btn btn-icon btn-ghost navbar__icon-btn hide-mobile" title="Messages">
                <MessageSquare size={18} />
              </Link>
              <Link to="/dashboard" className="btn btn-icon btn-ghost navbar__icon-btn hide-mobile" title="Dashboard">
                <LayoutDashboard size={18} />
              </Link>

              {/* Avatar Dropdown */}
              <div className="navbar__avatar-wrap">
                <button
                  id="avatar-dropdown-btn"
                  className="navbar__avatar"
                  onClick={() => setDropdownOpen(d => !d)}
                >
                  <img src={user.avatar} alt={user.name} />
                  <span className="navbar__avatar-dot" />
                </button>

                {dropdownOpen && (
                  <div className="navbar__dropdown animate-fade-scale">
                    <div className="navbar__dropdown-header">
                      <img src={user.avatar} alt={user.name} />
                      <div>
                        <p className="font-semibold">{user.name}</p>
                        <p className="text-xs text-secondary">{user.role}</p>
                      </div>
                    </div>
                    <hr className="divider" style={{ marginBlock: '0.5rem' }} />
                    <Link to="/profile" className="navbar__dropdown-item" onClick={() => setDropdownOpen(false)}>
                      <User size={15} /> Profile
                    </Link>
                    <Link to="/dashboard" className="navbar__dropdown-item" onClick={() => setDropdownOpen(false)}>
                      <LayoutDashboard size={15} /> Dashboard
                    </Link>
                    <Link to="/chat" className="navbar__dropdown-item" onClick={() => setDropdownOpen(false)}>
                      <MessageSquare size={15} /> Messages
                    </Link>
                    <hr className="divider" style={{ marginBlock: '0.5rem' }} />
                    <button className="navbar__dropdown-item navbar__dropdown-item--danger" onClick={handleLogout}>
                      <LogOut size={15} /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link to="/auth" className="btn btn-ghost btn-sm hide-mobile">Sign In</Link>
              <Link to="/auth?mode=register" className="btn btn-primary btn-sm">Get Started</Link>
            </>
          )}

          {/* Hamburger */}
          <button
            id="mobile-menu-btn"
            className="btn btn-icon btn-ghost navbar__hamburger"
            onClick={() => setMenuOpen(m => !m)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="navbar__mobile animate-fade-in">
          {NAV_LINKS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              <Icon size={16} /> {label}
            </NavLink>
          ))}
          {isAuthenticated ? (
            <>
              <Link to="/chat" className="navbar__mobile-link" onClick={() => setMenuOpen(false)}>
                <MessageSquare size={16} /> Messages
              </Link>
              <Link to="/dashboard" className="navbar__mobile-link" onClick={() => setMenuOpen(false)}>
                <LayoutDashboard size={16} /> Dashboard
              </Link>
              <button className="navbar__mobile-link navbar__mobile-link--danger" onClick={handleLogout}>
                <LogOut size={16} /> Sign Out
              </button>
            </>
          ) : (
            <div style={{ display: 'flex', gap: '0.75rem', padding: '0.5rem 1rem' }}>
              <Link to="/auth" className="btn btn-outline" style={{ flex: 1 }} onClick={() => setMenuOpen(false)}>Sign In</Link>
              <Link to="/auth?mode=register" className="btn btn-primary" style={{ flex: 1 }} onClick={() => setMenuOpen(false)}>Register</Link>
            </div>
          )}
        </div>
      )}

      {/* Overlay for dropdown */}
      {dropdownOpen && <div className="navbar__overlay" onClick={() => setDropdownOpen(false)} />}
    </header>
  );
}

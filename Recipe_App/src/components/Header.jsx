import { Link, useNavigate } from 'react-router-dom';
import {useAuth} from '../contexts/AuthContext'
import './Header.css'

function Header() {
  const navigate = useNavigate();
  const {user, isAuthenticated, logout} = useAuth();
  
  const handleLogout = () => {
    logout();
    navigate('/');
    };

  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="app-title">Reciparty</Link>
        <nav className="nav-links">
          <Link to="/recipes" className="nav-link">Recipes</Link>
          <Link to="/favorites" className="nav-link">Favorites</Link>
          <Link to="/cooklist" className="nav-link">Cook Later</Link>
          <div className="nav-user">
          <div className="auth-section">
          {isAuthenticated ? (
            <div className="user-info">
              <span className="username">👤 {user.username}</span>
              <button onClick={handleLogout} className="logout-button">
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="nav-link">
              Login
            </Link>
          )}
        </div>
        </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
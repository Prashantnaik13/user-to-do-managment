import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
    window.location.reload();

  }

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/dashboard">To-Do Manager</Link>
      </div>
      <div className="navbar-links">
        <span className="user-name">Hi, {user.name}</span>
        <Link to="/dashboard">Tasks</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/change-password">Change Password</Link>
        <button onClick={handleLogout} className="btn-logout">Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;

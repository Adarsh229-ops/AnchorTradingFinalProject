import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { logout } from '../utils/auth'

const Navbar = ({ isAuthenticated, setIsAuthenticated, user, setUser }) => {
  const location = useLocation()

  const handleLogout = () => {
    logout()
    setIsAuthenticated(false)
    setUser(null)
  }

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/">🪙 AnchorTrading</Link>
      </div>
      
      <div className="nav-links">
        <Link 
          to="/about" 
          className={location.pathname === '/about' ? 'active' : ''}
        >
          About
        </Link>
        
        {isAuthenticated ? (
          <>
            <Link 
              to="/dashboard" 
              className={location.pathname === '/dashboard' ? 'active' : ''}
            >
              Dashboard
            </Link>
            <span className="user-welcome">Welcome, {user?.username}</span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link 
              to="/login" 
              className={location.pathname === '/login' ? 'active' : ''}
            >
              Login
            </Link>
            <Link 
              to="/signup" 
              className={location.pathname === '/signup' ? 'active' : ''}
            >
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar
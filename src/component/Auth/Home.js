import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import "./AuthPage.css"

const Home = () => {
  const navigate = useNavigate()
  const { logout, isAuthenticated } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div>
      Home
      {isAuthenticated ? (
        <>
          <button><Link to="/dashboard">Dashboard</Link></button>
          <br /> <br />
          <button onClick={handleLogout}>Logout</button>
        </>
      ) : (
        <>
          <button><Link to="/login">Login</Link></button>
          <br /> <br />
          <button><Link to="/signup">Sign Up</Link></button>
        </>
      )}
    </div>
  )
}

export default Home
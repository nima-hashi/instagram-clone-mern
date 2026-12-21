
// Import useState to manage the logged-in user and current page
import { useState } from 'react'

// Import CSS
import './App.css'

// Import reusable components
import Sidebar from './components/Sidebar'
import Feed from './components/Feed'
import Suggestions from './components/Suggestions'
import Auth from './components/Auth'
import Profile from './components/Profile'

function App() {

  // Check whether a user is already logged in
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user')
    return savedUser ? JSON.parse(savedUser) : null
  })

  // Track which page the user is viewing
  const [currentPage, setCurrentPage] = useState('home')

  // Handle successful login
  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser)
    setCurrentPage('home')
  }

  // Handle user logout
  const handleLogout = () => {
    // Remove authentication information from the browser
    localStorage.removeItem('token')
    localStorage.removeItem('user')

    // Clear the current user
    setUser(null)
    setCurrentPage('home')
  }

  // Show authentication screen if nobody is logged in
  if (!user) {
    return <Auth onLogin={handleLogin} />
  }

  // Show Instagram once the user is logged in
  return (
    <div className="app">

      {/* Left sidebar, including logout */}
      <Sidebar
        onLogout={handleLogout}
        onNavigate={setCurrentPage}
        currentPage={currentPage}
      />

      {/* Display the selected page */}
      {currentPage === 'home' && <Feed user={user} />}
      {currentPage === 'profile' && <Profile user={user} />}

      {/* Right sidebar */}
      <Suggestions />

    </div>
  )
}

export default App

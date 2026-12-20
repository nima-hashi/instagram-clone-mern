
 // Import useState to manage the logged-in user
import { useState } from 'react'

// Import CSS
import './App.css'

// Import reusable components
import Sidebar from './components/Sidebar'
import Feed from './components/Feed'
import Suggestions from './components/Suggestions'
import Auth from './components/Auth'

function App() {

  // Check whether a user is already logged in
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user')
    return savedUser ? JSON.parse(savedUser) : null
  })

  // Handle successful login
  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser)
  }

  // Handle user logout
  const handleLogout = () => {
    // Remove authentication information from the browser
    localStorage.removeItem('token')
    localStorage.removeItem('user')

    // Clear the current user
    setUser(null)
  }

  // Show authentication screen if nobody is logged in
  if (!user) {
    return <Auth onLogin={handleLogin} />
  }

  // Show Instagram once the user is logged in
  return (
    <div className="app">

      {/* Left sidebar */}
      <Sidebar />

      {/* Main feed */}
      <Feed user={user} />

      {/* Right sidebar */}
      <Suggestions />

      {/* Logout button */}
      <button onClick={handleLogout}>
        Log Out
      </button>

    </div>
  )
}

export default App

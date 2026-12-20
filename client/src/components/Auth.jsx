
 // Import useState to manage form input values
import { useState } from 'react'

// Component for handling user registration and login
function Auth({ onLogin }) {

  // Track whether the user is registering or logging in
  const [isRegistering, setIsRegistering] = useState(true)

  // Store the username entered by the user
  const [username, setUsername] = useState('')

  // Store the email entered by the user
  const [email, setEmail] = useState('')

  // Store the password entered by the user
  const [password, setPassword] = useState('')

  // Handle user registration
  const handleRegister = async () => {
    try {
      // Send registration information to our backend
      const response = await fetch('http://127.0.0.1:5000/api/auth/register', {
        method: 'POST',

        // Tell the backend we are sending JSON
        headers: {
          'Content-Type': 'application/json'
        },

        // Send the registration information
        body: JSON.stringify({
          username,
          email,
          password
        })
      })

      // Convert the backend response into a JavaScript object
      const data = await response.json()

      // Check whether registration was successful
      if (!response.ok) {
        throw new Error(data.message || 'Registration failed')
      }

      // Confirm successful registration
      alert('Account created successfully! You can now log in.')

      // Switch to the login form
      setIsRegistering(false)

      // Clear the password field
      setPassword('')

    } catch (error) {
      // Display registration errors
      alert(error.message)
    }
  }

  // Handle user login
  const handleLogin = async () => {
    try {
      // Send login information to our backend
      const response = await fetch('http://127.0.0.1:5000/api/auth/login', {
        method: 'POST',

        // Tell the backend we are sending JSON
        headers: {
          'Content-Type': 'application/json'
        },

        // Send the user's email and password
        body: JSON.stringify({
          email,
          password
        })
      })

      // Convert the backend response into a JavaScript object
      const data = await response.json()

      // Check whether login was successful
      if (!response.ok) {
        throw new Error(data.message || 'Login failed')
      }

      // Save the JWT token in the browser
      localStorage.setItem('token', data.token)

      // Save the logged-in user's information
      localStorage.setItem('user', JSON.stringify(data.user))

      // Notify App that the user has logged in
      onLogin(data.user)

    } catch (error) {
      // Display login errors
      alert(error.message)
    }
  }

  return (
    <div className="auth">
      <h2>{isRegistering ? 'Create an Account' : 'Log In'}</h2>

      {/* Show the username field only during registration */}
      {isRegistering && (
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
        />
      )}

      {/* Email input */}
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />

      {/* Password input */}
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />

      {/* Submit button */}
      <button onClick={isRegistering ? handleRegister : handleLogin}>
        {isRegistering ? 'Register' : 'Log In'}
      </button>

      {/* Switch between registration and login */}
      <p>
        {isRegistering
          ? 'Already have an account?'
          : "Don't have an account?"}

        <button onClick={() => setIsRegistering(!isRegistering)}>
          {isRegistering ? 'Log In' : 'Register'}
        </button>
      </p>
    </div>
  )
}

export default Auth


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

  // Store success and error messages
  const [message, setMessage] = useState('')

  // Track whether a request is processing
  const [isLoading, setIsLoading] = useState(false)

  // Handle user registration
  const handleRegister = async () => {
    setMessage('')
    setIsLoading(true)

    try {
      // Send registration information to our backend
      const response = await fetch('http://127.0.0.1:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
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

      // Display a success message
      setMessage('Account created successfully! You can now log in.')

      // Switch to the login form
      setIsRegistering(false)

      // Clear the password field
      setPassword('')

    } catch (error) {
      // Display the error inside the form
      setMessage(error.message)

    } finally {
      // Stop the loading state
      setIsLoading(false)
    }
  }

  // Handle user login
  const handleLogin = async () => {
    setMessage('')
    setIsLoading(true)

    try {
      // Send login information to our backend
      const response = await fetch('http://127.0.0.1:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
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
      // Display the error inside the form
      setMessage(error.message)

    } finally {
      // Stop the loading state
      setIsLoading(false)
    }
  }

  // Clear messages when switching between forms
  const handleFormSwitch = () => {
    setIsRegistering(!isRegistering)
    setMessage('')
  }

  return (
    <div className="auth">

      <h2>{isRegistering ? 'Create an Account' : 'Log In'}</h2>

      {/* Display success or error messages */}
      {message && (
        <p className="auth-message" role="status">
          {message}
        </p>
      )}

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
      <button
        onClick={isRegistering ? handleRegister : handleLogin}
        disabled={isLoading}
      >
        {isLoading
          ? 'Please wait...'
          : isRegistering
            ? 'Register'
            : 'Log In'}
      </button>

      {/* Switch between registration and login */}
      <p>
        {isRegistering
          ? 'Already have an account?'
          : "Don't have an account?"}

        <button
          onClick={handleFormSwitch}
          disabled={isLoading}
        >
          {isRegistering ? 'Log In' : 'Register'}
        </button>
      </p>

    </div>
  )
}

export default Auth

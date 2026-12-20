
// Import useState to store form input values
import { useState } from 'react'

// Component for creating a new Instagram post
function CreatePost({ onPostCreated }) {

  // Store the image URL entered by the user
  const [imageUrl, setImageUrl] = useState('')

  // Store the caption entered by the user
  const [caption, setCaption] = useState('')

  // Handle form submission
  const handleSubmit = async (event) => {

    // Prevent the browser from refreshing the page
    event.preventDefault()

    // Retrieve the logged-in user's JWT token
    const token = localStorage.getItem('token')

    // Make sure the user is logged in
    if (!token) {
      console.error('Please log in before creating a post')
      return
    }

    try {
      // Send the new post information to our backend
      const response = await fetch('http://127.0.0.1:5000/api/posts', {
        method: 'POST',

        // Tell the backend we are sending JSON and include our JWT
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },

        // Send only the image URL and caption
        // The backend gets the username from the authenticated user
        body: JSON.stringify({
          imageUrl,
          caption
        })
      })

      // Check whether the backend successfully created the post
      if (!response.ok) {
        throw new Error('Failed to create post')
      }

      // Convert the backend response into a JavaScript object
      const data = await response.json()

      // Tell the parent component that a new post was created
      onPostCreated(data)

      // Clear the form after successfully creating a post
      setImageUrl('')
      setCaption('')

    } catch (error) {
      // Handle errors if the request fails
      console.error('Error creating post:', error)
    }
  }

  return (
    <div className="create-post">
      <h2>Create a Post</h2>

      {/* Form for collecting post information */}
      <form onSubmit={handleSubmit}>

        {/* Image URL input */}
        <input
          type="text"
          placeholder="Image URL"
          value={imageUrl}
          onChange={(event) => setImageUrl(event.target.value)}
        />

        {/* Caption input */}
        <textarea
          placeholder="Write a caption..."
          value={caption}
          onChange={(event) => setCaption(event.target.value)}
        />

        {/* Submit button */}
        <button type="submit">
          Share Post
        </button>

      </form>
    </div>
  )
}

export default CreatePost

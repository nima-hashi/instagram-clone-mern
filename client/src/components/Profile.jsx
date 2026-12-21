
import { useState, useEffect } from 'react'

// Component for displaying the logged-in user's profile
function Profile({ user }) {

  // Store posts created by the logged-in user
  const [posts, setPosts] = useState([])

  // Track whether posts are loading
  const [isLoading, setIsLoading] = useState(true)

  // Get the logged-in user's ID
  const currentUserId = user._id || user.id

  // Fetch posts when the profile page loads
  useEffect(() => {

    const fetchUserPosts = async () => {
      try {
        const response = await fetch('http://127.0.0.1:5000/api/posts')

        if (!response.ok) {
          throw new Error('Failed to load posts')
        }

        const data = await response.json()

        // Keep only posts created by the logged-in user
        const userPosts = data.filter(
          (post) => post.userId === currentUserId
        )

        setPosts(userPosts)

      } catch (error) {
        console.error('Error fetching profile posts:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchUserPosts()

  }, [currentUserId])

  return (
    <main className="profile">

      {/* Display the user's account information */}
      <h2>{user.username}</h2>
      <p>{user.email}</p>

      {/* Display the total number of posts */}
      <p>{posts.length} posts</p>

      <h3>My Posts</h3>

      {/* Display loading message */}
      {isLoading && <p>Loading posts...</p>}

      {/* Display an empty state */}
      {!isLoading && posts.length === 0 && (
        <p>You haven't shared any posts yet.</p>
      )}

      {/* Display the user's posts */}
      {!isLoading && posts.map((post) => (
        <div className="profile-post" key={post._id}>
          <img
            src={post.imageUrl}
            alt="My post"
          />
          <p>{post.caption}</p>
        </div>
      ))}

    </main>
  )
}

export default Profile

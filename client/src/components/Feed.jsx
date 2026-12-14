
// Main feed component for Instagram

// Import hooks to manage state and fetch data
import { useState, useEffect } from 'react'

// Import our reusable PostCard component
import PostCard from './PostCard'

function Feed() {

  // Store posts retrieved from our backend
  const [posts, setPosts] = useState([])

  // Fetch posts when the Feed component first loads
  useEffect(() => {

    fetch('http://127.0.0.1:5000/api/posts')
      .then((response) => response.json())
      .then((data) => {
        // Store the posts returned by our backend
        setPosts(data)
      })

  }, [])

  return (
    <main className="feed">

      <h2>Home Feed</h2>

      {/* Loop through our posts and create a PostCard for each one */}
      {posts.map((post) => (
        <PostCard
          key={post._id}
          username={post.username}
          imageUrl={post.imageUrl}
          caption={post.caption}
        />
      ))}

    </main>
  )
}

export default Feed


// Main feed component for Instagram

// Import the CreatePost component
import CreatePost from './CreatePost'

// Import hooks to manage state and fetch data
import { useState, useEffect } from 'react'

// Import our reusable PostCard component
import PostCard from './PostCard'

function Feed() {

    // Store posts retrieved from our backend
    const [posts, setPosts] = useState([])

    // Add a newly created post to the feed
    const handlePostCreated = (newPost) => {
        setPosts((previousPosts) => [newPost, ...previousPosts])
    }

    // Handle liking a post
    const handleLike = async (postId) => {
        try {
            // Send a request to the backend to like this post
            const response = await fetch(
                `http://127.0.0.1:5000/api/posts/${postId}/like`,
                {
                    method: 'PUT'
                }
            )

            // Check whether the backend successfully liked the post
            if (!response.ok) {
                throw new Error('Failed to like post')
            }

            // Get the updated post returned by the backend
            const updatedPost = await response.json()

            // Update the post in our React state
            setPosts((previousPosts) =>
                previousPosts.map((post) =>
                    post._id === updatedPost._id ? updatedPost : post
                )
            )

        } catch (error) {
            // Handle errors if the request fails
            console.error('Error liking post:', error)
        }
    }

    // Handle submitting a new comment
    const handleAddComment = async (postId, commentText) => {
        try {
            // Send the new comment to our backend
            const response = await fetch(
                `http://127.0.0.1:5000/api/posts/${postId}/comments`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        username: 'nima',
                        text: commentText
                    })
                }
            )

            // Check whether the backend successfully added the comment
            if (!response.ok) {
                throw new Error('Failed to add comment')
            }

            // Get the updated post returned by the backend
            const updatedPost = await response.json()

            // Update the post in React state
            setPosts((previousPosts) =>
                previousPosts.map((post) =>
                    post._id === updatedPost._id ? updatedPost : post
                )
            )

        } catch (error) {
            // Handle errors if the request fails
            console.error('Error adding comment:', error)
        }
    }

    // Fetch posts when the Feed component first loads
    useEffect(() => {
        fetch('http://127.0.0.1:5000/api/posts')
            .then((response) => response.json())
            .then((data) => {
                // Store the posts returned by our backend
                setPosts(data)
            })
            .catch((error) => {
                // Handle errors if fetching posts fails
                console.error('Error fetching posts:', error)
            })
    }, [])

    return (
        <main className="feed">

            <CreatePost onPostCreated={handlePostCreated} />

            <h2>Home Feed</h2>

            {/* Loop through our posts and create a PostCard for each one */}
            {posts.map((post) => (
                <PostCard
                    key={post._id}
                    id={post._id}
                    username={post.username}
                    imageUrl={post.imageUrl}
                    caption={post.caption}
                    likes={post.likes}
                    onLike={handleLike}
                    likedBy={post.likedBy}
                    comments={post.comments}
                    onAddComment={handleAddComment}
                />
            ))}

        </main>
    )
}

// Export Feed so App.jsx can use it
export default Feed

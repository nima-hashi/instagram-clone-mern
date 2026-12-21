
import CreatePost from './CreatePost'
import { useState, useEffect } from 'react'
import PostCard from './PostCard'

function Feed({ user }) {

    // Store posts retrieved from our backend
    const [posts, setPosts] = useState([])

    // Track loading and error states
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState('')

    // Get the JWT token stored after login
    const token = localStorage.getItem('token')

    // Get the logged-in user's ID
    const currentUserId = user._id || user.id

    // Add a newly created post to the beginning of the feed
    const handlePostCreated = (newPost) => {
        setPosts((previousPosts) => [newPost, ...previousPosts])
    }

    // Like or unlike a post
    const handleLike = async (postId) => {
        try {
            const response = await fetch(
                `http://127.0.0.1:5000/api/posts/${postId}/like`,
                {
                    method: 'PUT',
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            )

            if (!response.ok) {
                throw new Error('Failed to like post')
            }

            const updatedPost = await response.json()

            setPosts((previousPosts) =>
                previousPosts.map((post) =>
                    post._id === updatedPost._id ? updatedPost : post
                )
            )

        } catch (error) {
            console.error('Error liking post:', error)
        }
    }

    // Add a comment to a post
    const handleAddComment = async (postId, commentText) => {
        try {
            const response = await fetch(
                `http://127.0.0.1:5000/api/posts/${postId}/comments`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ text: commentText })
                }
            )

            if (!response.ok) {
                throw new Error('Failed to add comment')
            }

            const updatedPost = await response.json()

            setPosts((previousPosts) =>
                previousPosts.map((post) =>
                    post._id === updatedPost._id ? updatedPost : post
                )
            )

        } catch (error) {
            console.error('Error adding comment:', error)
        }
    }

    // Edit a post caption
    const handleEdit = async (postId, caption) => {
        try {
            const response = await fetch(
                `http://127.0.0.1:5000/api/posts/${postId}`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ caption })
                }
            )

            if (!response.ok) {
                throw new Error('Failed to update post')
            }

            const updatedPost = await response.json()

            // Update the post in React state
            setPosts((previousPosts) =>
                previousPosts.map((post) =>
                    post._id === updatedPost._id ? updatedPost : post
                )
            )

        } catch (error) {
            console.error('Error updating post:', error)
            alert('Could not update post. Please try again.')
        }
    }

    // Delete a post
    const handleDelete = async (postId) => {

        // Ask for confirmation before deleting
        const confirmed = window.confirm('Are you sure you want to delete this post?')

        if (!confirmed) return

        try {
            const response = await fetch(
                `http://127.0.0.1:5000/api/posts/${postId}`,
                {
                    method: 'DELETE',
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            )

            if (!response.ok) {
                throw new Error('Failed to delete post')
            }

            // Remove the deleted post from React state
            setPosts((previousPosts) =>
                previousPosts.filter((post) => post._id !== postId)
            )

        } catch (error) {
            console.error('Error deleting post:', error)
            alert('Could not delete post. Please try again.')
        }
    }

    // Fetch posts when the component loads
    useEffect(() => {

        const fetchPosts = async () => {
            try {
                setIsLoading(true)
                setError('')

                const response = await fetch('http://127.0.0.1:5000/api/posts')

                if (!response.ok) {
                    throw new Error('Failed to load posts')
                }

                const data = await response.json()
                setPosts(data)

            } catch (error) {
                setError(error.message)

            } finally {
                setIsLoading(false)
            }
        }

        fetchPosts()

    }, [])

    return (
        <main className="feed">

            <CreatePost onPostCreated={handlePostCreated} />

            <h2>Home Feed</h2>

            {isLoading && <p>Loading posts...</p>}

            {error && <p className="feed-error">{error}</p>}

            {!isLoading && !error && posts.length === 0 && (
                <p>No posts yet. Be the first to share something!</p>
            )}

            {!isLoading && !error && posts.map((post) => (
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
                    currentUserId={currentUserId}
                    isOwner={post.userId === currentUserId}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            ))}

        </main>
    )
}

export default Feed

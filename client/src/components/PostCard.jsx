
// Component for displaying an individual Instagram post

import { useState } from 'react'

// Receive post information through props
function PostCard(props) {

  // Store the text currently being typed into the comment input
  const [commentText, setCommentText] = useState("")

  // Check whether the logged-in user has liked this post
  const isLiked = props.likedBy?.includes(props.currentUserId)

  return (
    <div className="post-card">

      {/* Display the username passed from Feed */}
      <h3>{props.username}</h3>

      {/* Display the image passed from Feed */}
      <img src={props.imageUrl} alt="Instagram post" />

      {/* Display the caption passed from Feed */}
      <p>{props.caption}</p>

      {/* Display the number of likes */}
      <p>{props.likes} likes</p>

      {/* Like / Unlike button */}
      <button onClick={() => props.onLike(props.id)}>
        {isLiked ? "Unlike ❤️" : "Like 🤍"}
      </button>

      {/* Display comments belonging to this post */}
      <div className="comments">

        <h4>Comments</h4>

        {/* Loop through the comments and display each one */}
        {props.comments?.map((comment) => (
          <p key={comment._id}>
            <strong>{comment.username}:</strong> {comment.text}
          </p>
        ))}

        {/* Input for writing a new comment */}
        <input
          type="text"
          placeholder="Add a comment..."
          value={commentText}
          onChange={(event) => setCommentText(event.target.value)}
        />

        {/* Submit the comment */}
        <button
          onClick={async () => {
            // Prevent submitting an empty comment
            if (!commentText.trim()) return

            // Ask Feed to save the comment
            await props.onAddComment(props.id, commentText)

            // Clear the input after submitting
            setCommentText("")
          }}
        >
          Post
        </button>

      </div>

    </div>
  )
}

// Export PostCard so Feed.jsx can use it
export default PostCard

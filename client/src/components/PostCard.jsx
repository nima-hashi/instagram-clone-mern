
import { useState } from 'react'

// Component for displaying an individual Instagram post
function PostCard(props) {

  // Store the text currently being typed into the comment input
  const [commentText, setCommentText] = useState("")

  // Store the caption being edited
  const [editedCaption, setEditedCaption] = useState(props.caption)

  // Track whether the post is currently being edited
  const [isEditing, setIsEditing] = useState(false)

  // Check whether the logged-in user has liked this post
  const isLiked = props.likedBy?.includes(props.currentUserId)

  return (
    <div className="post-card">

      <div className="post-header">
        <h3>{props.username}</h3>

        {/* Show edit and delete controls only to the post owner */}
        {props.isOwner && (
          <div className="post-management">
            <button onClick={() => setIsEditing(true)}>Edit</button>
            <button onClick={() => props.onDelete(props.id)}>Delete</button>
          </div>
        )}
      </div>

      <img
        className="post-image"
        src={props.imageUrl}
        alt="Instagram post"
      />

      <div className="post-actions">
        <button onClick={() => props.onLike(props.id)}>
          {isLiked ? "❤️" : "🤍"}
        </button>
        <span>{props.likes} likes</span>
      </div>

      <div className="post-content">

        {/* Display caption or editing form */}
        {isEditing ? (
          <div>
            <input
              type="text"
              value={editedCaption}
              onChange={(event) => setEditedCaption(event.target.value)}
            />

            <button onClick={async () => {
              if (!editedCaption.trim()) return

              await props.onEdit(props.id, editedCaption)
              setIsEditing(false)
            }}>
              Save
            </button>

            <button onClick={() => {
              setEditedCaption(props.caption)
              setIsEditing(false)
            }}>
              Cancel
            </button>
          </div>
        ) : (
          <p>
            <strong>{props.username}</strong> {props.caption}
          </p>
        )}

      </div>

      <div className="comments">
        <h4>Comments</h4>

        {props.comments?.map((comment) => (
          <p key={comment._id}>
            <strong>{comment.username}:</strong> {comment.text}
          </p>
        ))}

        <div className="comment-input">
          <input
            type="text"
            placeholder="Add a comment..."
            value={commentText}
            onChange={(event) => setCommentText(event.target.value)}
          />

          <button onClick={async () => {
            if (!commentText.trim()) return

            await props.onAddComment(props.id, commentText)
            setCommentText("")
          }}>
            Post
          </button>
        </div>
      </div>

    </div>
  )
}

export default PostCard

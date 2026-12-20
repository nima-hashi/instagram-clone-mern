
// Component for displaying an individual Instagram post

// Receive post information through props
function PostCard(props) {

  // Check whether the current user has liked this post
  const isLiked = props.likedBy?.includes("demo-user-1")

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

    </div>
  )
}

// Export PostCard so Feed.jsx can use it
export default PostCard

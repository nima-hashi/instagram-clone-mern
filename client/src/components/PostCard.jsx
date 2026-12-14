
// Component for displaying an individual Instagram post

// Receive post information through props
function PostCard(props) {
  return (
    <div className="post-card">

      {/* Display the username passed from Feed */}
      <h3>{props.username}</h3>

      {/* Display the image passed from Feed */}
      <img src={props.imageUrl} alt="Instagram post" />

      {/* Display the caption passed from Feed */}
      <p>{props.caption}</p>

    </div>
  )
}

// Export PostCard so Feed.jsx can use it
export default PostCard

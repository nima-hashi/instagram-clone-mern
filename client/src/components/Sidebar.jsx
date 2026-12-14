// Sidebar component for Instagram navigation

function Sidebar() {
  return (
    <aside className="sidebar">

      {/* Instagram logo */}
      <h2>Instagram</h2>

      {/* Navigation menu */}
      <nav>
        <p>Home</p>
        <p>Search</p>
        <p>Explore</p>
        <p>Messages</p>
        <p>Notifications</p>
        <p>Create</p>
        <p>Profile</p>
      </nav>

    </aside>
  )
}

// Export Sidebar so other files can use it
export default Sidebar
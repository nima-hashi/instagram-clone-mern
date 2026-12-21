
// Sidebar component for Instagram navigation
function Sidebar({ onLogout, onNavigate, currentPage }) {

  return (
    <aside className="sidebar">

      <h2>Instagram</h2>

      <nav>

        {/* Navigate to the Home feed */}
        <p
          onClick={() => onNavigate('home')}
          className={currentPage === 'home' ? 'active' : ''}
        >
          Home
        </p>

        <p>Search</p>
        <p>Explore</p>
        <p>Messages</p>
        <p>Notifications</p>
        <p>Create</p>

        {/* Navigate to the user's profile */}
        <p
          onClick={() => onNavigate('profile')}
          className={currentPage === 'profile' ? 'active' : ''}
        >
          Profile
        </p>

      </nav>

      {/* Log out of the application */}
      <button onClick={onLogout}>Log Out</button>

    </aside>
  )
}

export default Sidebar

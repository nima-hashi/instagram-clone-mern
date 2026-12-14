// Main component for our Instagram Clone
import './App.css'

// Import reusable components
import Sidebar from './components/Sidebar'
import Feed from './components/Feed'
import Suggestions from './components/Suggestions'
import CreatePost from './components/CreatePost'

function App() {
  return (
    <div className="app">

      {/* Left sidebar */}
      <Sidebar />

      {/* Form for creating new posts */}
      <CreatePost />

      {/* Main feed */}
      <Feed />

      {/* Right sidebar */}
      <Suggestions />

    </div>
  )
}

export default App
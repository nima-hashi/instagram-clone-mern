
// Main component for our Instagram Clone
import './App.css'

// Import reusable components
import Sidebar from './components/Sidebar'
import Feed from './components/Feed'
import Suggestions from './components/Suggestions'

function App() {
  return (
    <div className="app">

      {/* Left sidebar */}
      <Sidebar />

      {/* Main feed */}
      <Feed />

      {/* Right sidebar */}
      <Suggestions />

    </div>
  )
}

export default App

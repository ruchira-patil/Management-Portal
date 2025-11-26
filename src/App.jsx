import NavBar from './components/NavBar.jsx'
import Router from './router.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar />
      <div className="p-4">
        <Router />
      </div>
    </div>
  )
}

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Booking from './pages/Booking'
import TripDetails from './pages/TripDetails'
import DestinationDetails from './pages/DestinationDetails'

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/trip/:id" element={<TripDetails />} />
        <Route path="/destinations/:id" element={<DestinationDetails />} />
        <Route path="/booking/:id" element={<Booking />} />
      </Routes>
    </Router>
  )
}

export default App

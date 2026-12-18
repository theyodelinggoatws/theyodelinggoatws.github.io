import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import EventsPage from './pages/EventsPage'
import VenuePage from './pages/VenuePage'
import GalleryPage from './pages/GalleryPage'
import ContactPage from './pages/ContactPage'
import MemorialPage from './pages/MemorialPage'
import ScrollToTop from './components/ScrollToTop'

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/venue" element={<VenuePage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/memorial" element={<MemorialPage />} />
        {/* Unknown URLs go home instead of showing a blank page */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}

export default App


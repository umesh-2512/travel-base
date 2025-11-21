import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import HowItWorks from './pages/HowItWorks'
import Stories from './pages/Stories'
import Planner from './pages/Planner'
import About from './pages/About'
import BookFlight from './pages/BookFlight'
import BookHotel from './pages/BookHotel'
import ScrollToTop from './components/ScrollToTop'

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/flights" element={<BookFlight />} />
          <Route path="/hotels" element={<BookHotel />} />
          <Route path="/stories" element={<Stories />} />
          <Route path="/planner" element={<Planner />} />
          <Route path="/about" element={<About />} />
        </Route>
      </Routes>
    </>
  )
}

export default App


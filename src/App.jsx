import { Star } from 'lucide-react'
import './App.css'
import Navbar from './sections/Navbar'
import Hero from './sections/Hero'



function App() {
  return (
    <div className="app">
    <Navbar />
    <div className="divider"></div>
    <Hero />
    </div>
  )
}

export default App

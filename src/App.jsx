import './App.css'
import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import Features from './sections/Features'


function App() {
  return (
    <div className="app">
    <Navbar />
    <div className="divider"></div>
    <Hero />
    <div className="divider"></div>
    <Features />
    </div>
  )
}

export default App

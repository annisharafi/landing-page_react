import './App.css'
import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import Features from './sections/Features'
import FaqList from './sections/FaqList'
import Footer from './sections/Footer'

function App() {
  return (
    <div className="app">
    <Navbar />
    <div className="divider"></div>
    <Hero />
    <div className="divider"></div>
    <Features />
    <div className="divider"></div>
    <FaqList />
    <div className="divider"></div>
    <Footer />
    </div>
  )
}

export default App

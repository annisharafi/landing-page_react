import { Star } from 'lucide-react'
import './App.css'
import Button from './ui/Button.jsx'
import Card from './ui/Card.jsx'

function App() {
  return (
    <div className="app">
      <Button label="Menu" />
      <Card
        icon={Star}
        title="Feature Title"
        description="This is a description of the feature."
      />
    </div>
  )
}

export default App

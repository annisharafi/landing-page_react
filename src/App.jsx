import { useState } from 'react'
import './App.css'
import Button from './ui/Button.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
  <Button label="Menu" />
  )
}

export default App

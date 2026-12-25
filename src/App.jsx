import { Star } from 'lucide-react'
import './App.css'
import Button from './ui/Button.jsx'
import Card from './ui/Card.jsx'
import FaqItems from './ui/FaqItem.jsx'

function App() {
  return (
    <div className="app">
      <Button label="Menu" />
      <Card
        icon={Star}
        title="Feature Title"
        description="This is a description of the feature."
      />

      <FaqItems
        questions={[
          "What is your return policy?",
          "How do I track my order?",
          "Can I purchase items again?",
        ]}
        answers={[
          "Our return policy allows you to return items within 30 days of purchase.",
          "You can track your order using the tracking number provided in your confirmation email.",
          "Yes, you can repurchase items by visiting your order history and selecting the items you wish to buy again.",
        ]}
      />
      
    </div>
  )
}

export default App

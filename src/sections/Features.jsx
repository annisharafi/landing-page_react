import "./Features.css";
import Card from "../ui/Card";
import { Truck, Coffee, CreditCard } from "lucide-react";

const featuresData = [
  {
    icon: Truck,
    title: "Fast delivery",
    description: "At your door in 30 minutes or less.",
  },
  {
    icon: Coffee,
    title: "Fresh coffee",
    description: "Roasted this week",
  },
  {
    icon: CreditCard,
    title: "Easy payment",
    description: "Pay the way you like",
  }
]
  

export default function Features() {
return (
    <section className="features" id="features">
      <h2 className="features__title">Why choose us</h2>
      <div className="features__cards">
        {featuresData.map((feature, index) => (
          <Card
            key={index}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </div>
    </section>
);
}

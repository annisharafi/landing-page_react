import "./Hero.css";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__content">
        <h1 className="hero__title">Fresh coffee, delivered</h1>
        <p className="hero__subtitle">From our kitchen to your door.</p>
        <div className="hero__actions">
          <Button label="Order now" variant="primary" />  
          <Button label="See the menu" />
        </div>
      </div>
    </section>
  );
}
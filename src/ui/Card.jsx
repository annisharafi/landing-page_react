import "./Card.css";

export default function Card({ icon: Icon, title, description, iconSize = 24 }) {
  return (
    <div className="card">
      <div className="card__icon">
        <Icon size={iconSize} aria-hidden="true" />
      </div>
     <h3 className="card__title">{title}</h3>
      <p className="card__description">{description}</p>
    </div>

    
  );
}


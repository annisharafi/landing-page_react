import "./Card.css";

function Card({ icon: Icon, title, description, iconSize = 24 }) {
  return (
    <article className="feature-card">
      {Icon && (
        <div className="feature-card__icon">
          <Icon size={iconSize} aria-hidden="true" />
        </div>
      )}
      <h3 className="feature-card__title">{title}</h3>
      <p className="feature-card__description">{description}</p>
    </article>
  );
}

export default Card;

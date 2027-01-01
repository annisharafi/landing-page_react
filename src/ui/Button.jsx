import "./Button.css"

export default function Button({ label, variant="secondary ", ...rest }) {
  return (
    <button className={`button button--${variant}`} {...rest}>
      {label}
    </button>
  );
}

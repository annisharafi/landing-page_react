import Button from "../ui/Button";
import "./Navbar.css";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar__logo">Kopi Pagi</div>
      <div className="navbar__actions">
        <Button
          label={isOpen ? "Close" : "Menu"}
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls="navbar-links"
        />
      </div>
      <ul
        id="navbar-links"
        className={`navbar__links${isOpen ? " navbar__links--open" : ""}`}
      >
        <li><a href="#features" onClick={() => setIsOpen(false)}>Features</a></li>
        <li><a href="#questions" onClick={() => setIsOpen(false)}>Questions</a></li>
      </ul>
    </nav>
  );
}
   
import { useState } from "react";
import "./FaqItem.css";


export default function FaqItems({ questions, answers }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (index) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <div className="faq-items">
      {questions.map((question, index) => {
        const isOpen = openIndex === index;

        return (
          <div className="faq-item" key={question}>
            <button
              type="button"
              className="faq-question"
              aria-expanded={isOpen}
              aria-controls={`faq-answer-${index}`}
              onClick={() => toggleItem(index)}
            >
              <span>{question}</span>
              <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
            </button>

            {isOpen && (
              <div
                id={`faq-answer-${index}`}
                className="faq-answer"
                role="region"
              >
                {answers[index]}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

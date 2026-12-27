import "./FaqItem.css";
import { useState } from "react";

export default function FaqItems({ questions, answers}) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (index) => {
    setOpenIndex((current) => (current === index ? null : index));
  };
  return (
  <div className="faq-items">
      {questions.map((question, index) => (
        <div className="faq-item" key={index} onClick={() => toggleItem(index)}>
          <div className="faq-item__question">
            <span>{question}</span>
            <span>{openIndex === index ? "-" : "+"}</span>
          </div>
          
          {openIndex === index && (
            <div className="faq-item__answer">
              {answers[index]}
            </div>
          )}
        </div>
      ))}
  </div>
  );
}

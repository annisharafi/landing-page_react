import "./FaqItem.css";
import { useState } from "react";

export default function FaqItems({ faqs}) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (index) => {
    setOpenIndex((current) => (current === index ? null : index));
  };
  return (
  <div className="faq-items">
      {faqs.map((faq, index) => (
        <div className="faq-item" key={index} onClick={() => toggleItem(index)}>
          <div className="faq-item__question">
            <span>{faq.question}</span>
            <span>{openIndex === index ? "-" : "+"}</span>
          </div>
          
          {openIndex === index && (
            <div className="faq-item__answer">
              {faq.answer}
            </div>
          )}
        </div>
      ))}
  </div>
  );
}

import "./FaqList.css";
import FaqItem from "../ui/FaqItem";

const faqData = [
  {
    question: "How do I place an order?",
    answer: "You can place an order through our website or mobile app. Simply select your items, add them to your cart, and proceed to checkout.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept various payment methods including credit/debit cards, PayPal, and Apple Pay.",
  },
    {
        question: "Can I track my order?", 
        answer: "Yes, once your order is confirmed, you will receive a tracking number via email or SMS. You can use this number to track your order on our website.",
    }
]

export default function FaqList() {
  return (
    <section className="faq-list" id="faq">
      <h2 className="faq-list__title">Frequently Asked Questions</h2>
      <div className="faq-list__items">
        <FaqItem faqs={faqData} />
      </div>
    </section>
  );
}
import React, { useState } from "react";
import "./FAQ.css";
import faqImg from "../assets/FAQs.png";

const faqData = [
  {
    question: "How can I place an order on DemoShop?",
    answer:
      "Browse our collections, select your favourite product, choose the required size or variant, and click Add to Cart. Proceed to checkout, enter your delivery details, and complete your payment to place the order.",
  },
  {
    question: "What payment methods are available?",
    answer:
      "We accept multiple payment options including UPI, Credit Cards, Debit Cards, Net Banking and other supported online payment methods.",
  },
  {
    question: "How can I track my order?",
    answer:
      "Once your order is shipped, you will receive tracking details. You can visit the My Orders section in your account to check the latest delivery status.",
  },
  {
    question: "Can I cancel my order after placing it?",
    answer:
      "Yes, you can request cancellation before the order is shipped. Visit My Orders, select your order and check the available cancellation option.",
  },
  {
    question: "What is your return and refund policy?",
    answer:
      "Eligible products can be returned within the specified return period. Once the returned product is verified, the refund will be processed according to our refund policy.",
  },
  {
    question: "How long does delivery usually take?",
    answer:
      "Delivery time depends on your location and product availability. You can check the estimated delivery date on the product page or during checkout.",
  },
  {
    question: "Do I need an account to shop on DemoShop?",
    answer:
      "Creating an account helps you manage orders, save your wishlist, track deliveries and enjoy a smoother shopping experience.",
  },
  {
    question: "How can I contact customer support?",
    answer:
      "You can reach our customer support team through the Contact Us page or the support details available on our website.",
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <div className="faq-container">
        {/* LEFT COLUMN: Heading + Subtitle + Image */}
        <div className="faq-left">
          <div className="faq-heading">
            <h2>
              Frequently Asked Questions
            </h2>
            <p>
              Find everything you need to know about orders, shipping, returns,
              and shopping on DemoShop.
            </p>
          </div>

          <div className="faq-image-wrapper">
            <img src={faqImg} alt="Online shopping FAQ" className="faq-image" />
          </div>
        </div>

        {/* RIGHT COLUMN: Accordion FAQ List */}
        <div className="faq-right">
          {faqData.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div
                className={`faq-item ${isOpen ? "active" : ""}`}
                key={index}
              >
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                >
                  <span className="faq-question-text">{faq.question}</span>
                  <span className={`faq-chevron ${isOpen ? "open" : ""}`}>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </button>

                <div
                  className="faq-answer-wrapper"
                  style={{
                    maxHeight: isOpen ? "260px" : "0px",
                  }}
                >
                  <p className="faq-answer">{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
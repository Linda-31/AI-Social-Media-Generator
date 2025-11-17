import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../Styles/App.css"; 

const FAQs = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How does the social media post creator work?",
      answer:
        "Social Media.AI post creator is 100% free to use to create social media content for your accounts. You just need to enter a prompt describing what you’d like to write about, and the tool will generate content automatically for you. You can alter the tone, rephrase, or regenerate your generated posts as needed.",
    },
   {
  question: "Can I customize the AI-generated social media posts?",
  answer:
    "Yes! After the AI generates your post, you can easily edit the text, tone, hashtags, and style to match your brand’s personality or campaign goals before posting.",
},
{
  question: "Does the AI support different languages or tones?",
  answer:
    "Absolutely. The AI can generate content in multiple languages and various tones such as professional, casual, humorous, or inspirational depending on what you select or describe in your prompt.",
},
{
  question: "Which platforms does the AI post generator support?",
  answer:
    "The AI currently supports generating post formats for popular platforms like Instagram, Facebook, and Twitter. Each platform’s post is tailored to its unique style and audience for better engagement.",
},

  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-section container py-5">
      <div className="row align-items-start">
        {/* Left Title */}
        <div className="col-md-4">
          <h2 className="faq-title fw-bold display-5">FAQs</h2>
        </div>

        {/* Right Accordion */}
        <div className="col-md-8">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item border-bottom pb-3 mb-3">
              <button
                className="faq-question d-flex justify-content-between align-items-center w-100 btn btn-link text-decoration-none p-0"
                onClick={() => toggleFAQ(index)}
              >
                <span className="fw-semibold text-dark fs-5 text-start">
                  {faq.question}
                </span>
                <span className="text-secondary fs-4">
                  {openIndex === index ? "▴" : "▾"}
                </span>
              </button>

              {openIndex === index && (
                <p className="faq-answer text-secondary mt-3 mb-0">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQs;

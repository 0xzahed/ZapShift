import React, { useState } from "react";
import { IoChevronUpOutline, IoChevronDownOutline } from "react-icons/io5";
import { IoIosArrowRoundForward } from "react-icons/io";

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "How does this posture corrector work?",
      answer:
        "A posture corrector works by providing support and gentle alignment to your shoulders, back, and spine, encouraging you to maintain proper posture throughout the day. Here's how it typically functions: A posture corrector works by providing support and gentle alignment to your shoulders.",
    },
    {
      question: "Is it suitable for all ages and body types?",
      answer:
        "Yes, our posture corrector is designed to be adjustable and suitable for various ages and body types. It features customizable straps to ensure a comfortable and secure fit for everyone.",
    },
    {
      question: "Does it really help with back pain and posture improvement?",
      answer:
        "Yes, when used consistently, a posture corrector can help reduce back pain and improve your posture by training your muscles to maintain proper alignment throughout the day.",
    },
    {
      question: "Does it have smart features like vibration alerts?",
      answer:
        "Some models include smart features like vibration alerts that remind you to correct your posture when you start to slouch, helping you develop better posture habits over time.",
    },
    {
      question: "How will I be notified when the product is back in stock?",
      answer:
        "You can sign up for email notifications on the product page, and we'll send you an alert as soon as the item is available for purchase again.",
    },
  ];

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="py-20 bg-[#EAECED]">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Question (FAQ)
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm">
            Enhance posture, mobility, and well-being effortlessly with Posture
            Pro. Achieve proper alignment, reduce pain, and strengthen your body
            with ease!
          </p>
        </div>

        <div className="space-y-4 mb-8">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`rounded-2xl border-2 transition-all ${
                openIndex === index
                  ? "bg-[#E8F5E9] border-[#CAEB66]"
                  : "bg-white border-gray-200"
              }`}
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left"
              >
                <span className="font-semibold text-gray-900 text-base pr-4">
                  {faq.question}
                </span>
                <span className="text-2xl text-gray-700 shrink-0">
                  {openIndex === index ? (
                    <IoChevronUpOutline />
                  ) : (
                    <IoChevronDownOutline />
                  )}
                </span>
              </button>

              {openIndex === index && (
                <div className="px-6 pb-5">
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex jutsify-center">
          <button className="flex items-center gap-2 px-6 py-3 bg-[#CAEB66] hover:bg-[#b8d959] rounded-full font-semibold text-gray-900 transition-all">
            See More FAQ's
            <span className="w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center text-xl">
              <IoIosArrowRoundForward />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Faq;

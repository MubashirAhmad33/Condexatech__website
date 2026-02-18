import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqData = [
  {
    question: "What services do you offer?",
    answer:
      "We provide UI/UX design, web app development, mobile app development, and custom software solutions tailored to your business needs.",
  },
  {
    question: "How can I get a quote for my project?",
    answer:
      "You can contact us via the contact form on our website or email us directly. We'll respond within 24 hours.",
  },
  {
    question: "Do you provide ongoing support?",
    answer:
      "Yes, we offer maintenance and support packages to ensure your software stays up-to-date and secure.",
  },
  {
    question: "What is your project turnaround time?",
    answer:
      "The timeline depends on the complexity of the project. Small projects may take 2–3 weeks, while larger projects can take several months.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="py-24 bg-gradient-to-b from-gray-50 via-white to-gray-50"
    >
      <div className="max-w-3xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            Everything you need to know before getting started.
          </p>
        </div>

        {/* FAQ Cards */}
        <div className="space-y-5">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className={`group rounded-2xl border transition-all duration-300 backdrop-blur-sm ${
                  isOpen
                    ? "bg-white border-blue-200 shadow-lg"
                    : "bg-white/80 border-gray-200 hover:shadow-md"
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex justify-between items-center p-6 text-left"
                >
                  <span className="text-lg font-semibold text-gray-900">
                    {item.question}
                  </span>

                  <ChevronDown
                    className={`w-5 h-5 text-blue-600 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Animated Answer */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden px-6">
                    <p className="pb-6 text-gray-600 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

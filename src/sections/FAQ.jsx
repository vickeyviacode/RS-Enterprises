import { useState } from "react";

const faqItems = [
  {
    question: "How can I book an AC service?",
    answer:
      "You can fill out the booking form on the website or contact RS Enterprises through phone or WhatsApp.",
  },
  {
    question: "Do you provide same-day service?",
    answer:
      "Same-day service may be available depending on technician availability and your location.",
  },
  {
    question: "Do you service all AC brands?",
    answer:
      "Yes, our technicians can handle most popular split AC, window AC, and commercial AC brands.",
  },
  {
    question: "Do you provide AC installation services?",
    answer:
      "Yes, we provide AC installation and uninstallation services for homes, offices, and commercial spaces.",
  },
  {
    question: "Which locations do you cover?",
    answer:
      "RS Enterprises serves Tambaram, Chromepet, Pallavaram, Medavakkam, Velachery, and nearby Chennai locations.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-blue-600 font-semibold uppercase tracking-wider mb-3">
            Frequently Asked Questions
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Need More Information?
          </h2>
        </div>

        <div className="space-y-4">
          {faqItems.map((item, index) => (
            <div
              key={item.question}
              className="border border-gray-200 rounded-xl overflow-hidden"
            >
              <button
                type="button"
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between text-left px-5 py-4 font-semibold text-gray-900 hover:bg-gray-50 transition"
              >
                <span>{item.question}</span>
                <span className="text-blue-600 text-xl">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>

              {openIndex === index && (
                <div className="px-5 pb-5 text-gray-600 leading-7">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
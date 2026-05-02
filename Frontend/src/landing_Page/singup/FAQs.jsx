import { useState } from "react";

// ✅ STEP 1: FAQ ka data (saare questions aur answers yahan hain)
const faqs = [
  {
    question: "What is a Zerodha account?",
    answer:
      "A Zerodha account is a combined demat and trading account that allows investors to buy, sell, and hold securities digitally. It is one of the most popular brokerage accounts in India.",
  },
  {
    question: "What documents are required to open a demat account?",
    answer:
      "You typically need your PAN card, Aadhaar card, a cancelled cheque or bank statement, and a passport-size photograph. The process is fully online and paperless.",
  },
  {
    question: "Is Zerodha account opening free?",
    answer:
      "Yes, opening a Zerodha account is completely free. There are no charges for account opening or Annual Maintenance Charges (AMC) for the first year.",
  },
  {
    question: "Are there any maintenance charges for a demat account?",
    answer:
      "Zerodha charges ₹300 + GST per year as AMC for a demat account after the first year. There are no charges if you have zero holdings in your account.",
  },
  {
    question: "Can I open a demat account without a bank account?",
    answer:
      "No, a bank account is mandatory to open a demat account. It is required for fund transfers, dividend credits, and other financial transactions.",
  },
  {
    question: "What is a Basic Services Demat Account (BSDA)?",
    answer:
      "A BSDA is a demat account with reduced maintenance charges for small investors. If your holding value is below ₹2 lakh, you qualify for a BSDA with zero or minimal AMC.",
  },
];

// ✅ STEP 2: Ek item ka component (ek question + answer)
function FAQItem({ question, answer, isOpen, onToggle }) {
  return (
    <div >
      {/* Blue line - open hone par badi ho jaati hai */}
      <div
        style={{
          width: isOpen ? "80px" : "50px",
          height: "3px",
          background: "linear-gradient(90deg, #387ED1, #5BA4F5)",
          borderRadius: "2px",
          transition: "width 0.3s ease",
        }}
      />

      {/* Question row - click karne par toggle hota hai */}
      <button
        onClick={onToggle}
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "18px 4px 18px 0",
          background: "none",
          border: "none",
          cursor: "pointer",
          textAlign: "left",
          gap: "16px",
        }}
      >
        <span
          style={{
            fontSize: "15px",
            fontFamily: "'Georgia', serif",
            fontWeight: "500",
            color: isOpen ? "#387ED1" : "#1a1a1a",
            transition: "color 0.25s ease",
            lineHeight: "1.4",
          }}
        >
          {question}
        </span>

        {/* Arrow icon - open hone par upar ghoom jaata hai */}
        <span
          style={{
            flexShrink: 0,
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.3s ease",
            color: "#387ED1",
          }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path
              d="M2 5L7 10L12 5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>

      {/* Answer - smooth open/close animation */}
      <div
        style={{
          display: "grid",
          gridTemplateRows: isOpen ? "1fr" : "0fr",
          transition: "grid-template-rows 0.35s ease",
        }}
      >
        <div style={{ overflow: "hidden" }}>
          <p
            style={{
              margin: "0 0 20px 0",
              fontSize: "14px",
              color: "#555",
              lineHeight: "1.7",
              paddingRight: "36px",
            }}
          >
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}

// STEP 3: Main component - yahi App.js mein use hoga
export default function FAQ() {
  // openIndex = abhi konsa item open hai (0 = pehla, null = koi nahi)
  const [openIndex, setOpenIndex] = useState(0);

  const handleToggle = (index) => {
    // Agar same item click kiya toh close karo, warna open karo
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        padding: "48px 16px",
      }}
    >
      <div
        style={{
          padding: "40px 48px",
        }}
      >
        <h2
          style={{
            fontSize: "22px",
            fontFamily: "'Georgia', serif",
            color: "#1a1a1a",
            marginBottom: "8px",
            fontWeight: "600",
          }}
        >
          FAQs
        </h2>
       
        {/* STEP 4: saare FAQs ko loop karke render karo */}
        {faqs.map((faq, index) => (
          <FAQItem
            key={index}
            question={faq.question}
            answer={faq.answer}
            isOpen={openIndex === index}
            onToggle={() => handleToggle(index)}
          />
        ))}
      </div>
    </div>
  );
}

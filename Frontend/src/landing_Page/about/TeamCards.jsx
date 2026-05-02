
import { useState } from "react";

// STEP 1: Ek Person ka data — yahan apna data daalo
const teamData = [
  {
    id: 1,
    image: "https://zerodha.com/static/images/Nikhil.jpg",
    name: "Nikhil Kamath",
    role: "Co-founder & CFO",
    bio: "Nikhil is an astute and experienced investor, and he heads financial planning at Zerodha. An avid reader, he always appreciates a good game of chess.",
  },
  {
    id: 2,
    image: "https://zerodha.com/static/images/Kailash.jpg",
    name: "Dr. Kailash Nadh",
    role: "CTO",
    bio: "Kailash has a PhD in Artificial Intelligence & Computational Linguistics, and is the brain behind all our technology and products. He has been a developer from his adolescence and continues to write code every day.",
  },
  {
    id: 3,
    image: "https://zerodha.com/static/images/Venu.jpg",
    name: "Venu Madhav",
    role: "COO",
    bio: "Venu is the backbone of Zerodha taking care of operations and ensuring that we are compliant to rules and regulations. He has over a dozen certifications in financial markets and is also proficient in technical analysis. Workouts, cycling, and adventuring is what he does outside of Zerodha.",
  },
  {
    id: 4,
    image: "https://zerodha.com/static/images/Seema.jpg",
    name: "Seema Patil",
    role: "Director",
    bio: "Seema who has lead the quality team since the beginning of Zerodha, is now a director. She is an extremely disciplined fitness enthusiast.",
  },
  {
    id: 5,
    image: "https://zerodha.com/static/images/karthik.jpg",
    name: "Karthik Rangappa",
    role: "Chief of Education",
    bio: "Karthik Guru Rangappa single handledly wrote Varsity, Zerodha's massive educational program. He heads investor education initiatives at Zerodha and loves stock markets, classic rock, single malts, and photography.",
  },
  {
    id: 6,
    image: "https://zerodha.com/static/images/Austin.jpg",
    name: "Austin Prakesh",
    role: "Director Strategy",
    bio: "Austin is a successful self-made entrepreneur from Singapore. His area of specialty revolves around helping organisations including grow by optimizing revenue streams and creating growth strategies. He is a boxing enthusiast and loves collecting exquisite watches.",
  },
];

//  STEP 2: Single Card Component
// Props: image, name, role, bio — ye sab bahar se aata hai
function PersonCard({ image, name, role, bio }) {
  // isOpen = bio dikhe ya na dikhe
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      style={{
        borderRadius: "16px",
        overflow: "hidden",
        boxShadow: "0 2px 16px rgba(0,0,0,0.08)",
        transition: "box-shadow 0.2s ease, transform 0.2s ease",
        cursor: "default",
        marginBottom:"100px"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,0.13)";
        e.currentTarget.style.transform = "translateY(-3px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "0 2px 16px rgba(0,0,0,0.08)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {/* ── Image ── */}
      <img
        src={image}
        alt={name}
        style={{
          width: "100%",
          height: "230px",
          objectFit: "cover",
          display: "block",
        }}
      />

      {/* ── Name + Role (image ke niche) ── */}
      <div style={{ padding: "16px 18px 0" }}>
        <p
          style={{
            fontSize: "13px",
            color: "#387ED1",
            fontFamily: "'Helvetica Neue', sans-serif",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
            marginBottom: "4px",
          }}
        >
          {role}
        </p>

        {/* ── Bio Heading row — click karne par toggle ── */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "none",
            border: "none",
            padding: "8px 0 12px",
            cursor: "pointer",
            textAlign: "left",
          }}
        >
          <span
            style={{
              fontSize: "17px",
              fontWeight: "600",
              fontFamily: "'Georgia', serif",
              color: "#1a1a1a",
            }}
          >
            {name}
          </span>

          {/* Dropdown arrow icon — open hone par ghoomta hai */}
          <span
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              transition: "background 0.25s ease, transform 0.3s ease",
              transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
            }}
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2 4L6 8L10 4"
                stroke={isOpen ? "#fff" : "#387ED1"}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>
      </div>

      {/* ── Bio Text — smooth open/close ── */}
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
              margin: "0",
              padding: "0 18px 18px",
              fontSize: "13.5px",
              color: "#555",
              lineHeight: "1.7",
              fontFamily: "'Helvetica Neue', sans-serif",
              borderTop: "0.5px solid #f0f0f0",
              paddingTop: "12px",
            }}
          >
            {bio}
          </p>
        </div>
      </div>
    </div>
  );
}

//  STEP 3: Main App — 6 cards ko grid mein dikhati hai
export default function TeamCards() {
  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "60px 50px",
        fontFamily: "sans-serif",
      }}
    >
     

      {/* cards ka grid — ek hi map loop se sab render hota hai */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "60px",
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        {teamData.map((person) => (
          // PersonCard ko ek baar likha, 6 baar use ho raha hai
          <PersonCard
            key={person.id}
            image={person.image}
            name={person.name}
            role={person.role}
            bio={person.bio}
          />
        ))}
      </div>
    </div>
  );
}

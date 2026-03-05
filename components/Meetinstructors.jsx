// import { FaLinkedinIn, FaYoutube, FaInstagram } from "react-icons/fa";
// import { FiArrowRight } from "react-icons/fi";

// // ── Social Button ──────────────────────────────────────────────────────────────
// const SocialBtn = ({ icon: Icon, bg, href }) => (
//   <a
//     href={href}
//     target="_blank"
//     rel="noopener noreferrer"
//     className="w-9 h-9 rounded-full flex items-center justify-center shadow-md
//                hover:-translate-y-0.5 transition-transform duration-200"
//     style={{ background: bg }}
//   >
//     <Icon size={15} color="#fff" />
//   </a>
// );

// // ── Hexagonal Image ────────────────────────────────────────────────────────────
// const HEX_CLIP =
//   "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)";

// const HexagonImage = ({ src, alt }) => (
//   <div className="relative flex-shrink-0" style={{ width: 230, height: 260 }}>
//     {/* Border hex */}
//     <div
//       className="absolute inset-0"
//       style={{
//         clipPath: HEX_CLIP,
//         background: "linear-gradient(145deg, #dde1e7, #c8ccd4)",
//       }}
//     />
//     {/* Photo hex */}
//     <div
//       className="absolute"
//       style={{
//         top: 4,
//         left: 4,
//         right: 4,
//         bottom: 4,
//         clipPath: HEX_CLIP,
//         background: "#e9ecef",
//         overflow: "hidden",
//       }}
//     >
//       <img
//         src={src}
//         alt={alt}
//         className="w-full h-full object-cover object-top"
//       />
//     </div>
//   </div>
// );

// // ── Main Export ────────────────────────────────────────────────────────────────
// export default function MeetInstructors() {
//   return (
//     <section
//       className="w-full py-16 bg-white"
//       style={{ fontFamily: "'Segoe UI', sans-serif" }}
//     >
//       <div className="max-w-6xl mx-auto px-6">
//         {/* ── Heading ── */}
//         <div className="text-center mb-14">
//           <p
//             className="text-gray-400 mb-1"
//             style={{
//               fontFamily: "'Brush Script MT', 'Dancing Script', cursive",
//               fontSize: "1.4rem",
//             }}
//           >
//             Meet the ones
//           </p>
//           <h2
//             className="inline-block font-black text-gray-900 leading-tight relative pb-2"
//             style={{
//               fontSize: "clamp(28px, 4vw, 40px)",
//               fontFamily: "'Segoe UI', Georgia, sans-serif",
//             }}
//           >
//             Teaching you
//             <span
//               className="absolute left-0 bottom-0 w-full h-[5px] rounded-full"
//               style={{ background: "#f5c518" }}
//             />
//           </h2>
//         </div>

//         {/* ── Desktop layout: text | hex hex | text ── */}
//         <div className="hidden md:flex items-start justify-center">
//           {/* ─ Left text (Dhaval) ─ */}
//           <div
//             className="flex flex-col items-end text-right pt-4"
//             style={{ maxWidth: 230 }}
//           >
//             <h3 className="text-[22px] font-black text-gray-900 leading-tight">
//               Dhaval Patel
//             </h3>
//             <p className="text-[12px] text-gray-500 font-semibold mt-2 leading-snug whitespace-pre-line text-center">
//               {
//                 "Data Entrepreneur (12+ Years),\nYouTuber,\nEx - Bloomberg, NVIDIA"
//               }
//             </p>
//             <p className="text-[13px] text-gray-600 mt-3 leading-relaxed">
//               I have 17 years of experience in Programming and Data Science
//               working for big tech companies like NVIDIA and Bloomberg. I also
//               run a famous YouTube channel called Codebasics where I pursue my
//               passion for teaching.
//             </p>
//             <button className="flex items-center gap-2 text-gray-800 text-[13px] font-bold mt-3 hover:text-blue-600 transition-colors">
//               Read More
//               <span className="w-5 h-5 rounded-full border-2 border-current flex items-center justify-center">
//                 <FiArrowRight size={11} />
//               </span>
//             </button>
//           </div>

//           {/* ─ Center hexagons ─ */}
//           <div className="flex items-start mx-6 gap-1">
//             {/* Dhaval hexagon + socials */}
//             <div className="flex flex-col items-center">
//               <HexagonImage src="/instructor_1.png" alt="Dhaval Patel" />
//               <div className="flex gap-2.5 mt-3">
//                 <SocialBtn icon={FaLinkedinIn} bg="#0077b5" href="#" />
//                 <SocialBtn icon={FaYoutube} bg="#ff0000" href="#" />
//               </div>
//             </div>

//             {/* Hemanand hexagon + socials (slight overlap) */}
//             <div
//               className="flex flex-col items-center"
//               style={{ marginLeft: -12 }}
//             >
//               <HexagonImage src="/instructor_2.png" alt="Hemanand Vadivel" />
//               <div className="flex gap-2.5 mt-3">
//                 <SocialBtn icon={FaLinkedinIn} bg="#0077b5" href="#" />
//                 <SocialBtn icon={FaInstagram} bg="#e1306c" href="#" />
//               </div>
//             </div>
//           </div>

//           {/* ─ Right text (Hemanand) ─ */}
//           <div
//             className="flex flex-col items-start text-left pt-4"
//             style={{ maxWidth: 230 }}
//           >
//             <h3 className="text-[22px] font-black text-gray-900 leading-tight">
//               Hemanand Vadivel
//             </h3>
//             <p className="text-[12px] text-gray-500 font-semibold mt-2 leading-snug">
//               Ex- Data Analytics Manager, 8+ Years in Europe, Microsoft
//               Certified, Certified Supply Chain Professional
//             </p>
//             <p className="text-[13px] text-gray-600 mt-3 leading-relaxed">
//               I'm a Mechanical Engineer who transitioned to a full-time Data &
//               Analytics Manager in the UK & Germany. I have delivered 30+
//               analytics projects over 15+ countries and trained professionals at
//               different levels to equip them with valuable analytics skills.
//             </p>
//             <button className="flex items-center gap-2 text-gray-800 text-[13px] font-bold mt-3 hover:text-blue-600 transition-colors">
//               Read More
//               <span className="w-5 h-5 rounded-full border-2 border-current flex items-center justify-center">
//                 <FiArrowRight size={11} />
//               </span>
//             </button>
//           </div>
//         </div>

//         {/* ── Mobile layout (stacked) ── */}
//         <div className="flex flex-col items-center gap-12 md:hidden">
//           {/* Dhaval */}
//           <div className="flex flex-col items-center text-center">
//             <HexagonImage src="/instructor_1.png" alt="Dhaval Patel" />
//             <div className="flex gap-2.5 mt-3">
//               <SocialBtn icon={FaLinkedinIn} bg="#0077b5" href="#" />
//               <SocialBtn icon={FaYoutube} bg="#ff0000" href="#" />
//             </div>
//             <h3 className="text-xl font-black text-gray-900 mt-4">
//               Dhaval Patel
//             </h3>
//             <p className="text-xs text-gray-500 font-semibold mt-1 max-w-[260px]">
//               Data Entrepreneur (12+ Years), YouTuber, Ex - Bloomberg, NVIDIA
//             </p>
//             <p className="text-sm text-gray-600 mt-2 max-w-[280px] leading-relaxed">
//               I have 17 years of experience in Programming and Data Science
//               working for big tech companies like NVIDIA and Bloomberg. I also
//               run a famous YouTube channel called Codebasics where I pursue my
//               passion for teaching.
//             </p>
//             <button className="flex items-center gap-2 text-gray-800 text-sm font-bold mt-2 hover:text-blue-600 transition-colors">
//               Read More
//               <span className="w-5 h-5 rounded-full border-2 border-current flex items-center justify-center">
//                 <FiArrowRight size={11} />
//               </span>
//             </button>
//           </div>

//           {/* Hemanand */}
//           <div className="flex flex-col items-center text-center">
//             <HexagonImage src="/instructor_2.png" alt="Hemanand Vadivel" />
//             <div className="flex gap-2.5 mt-3">
//               <SocialBtn icon={FaLinkedinIn} bg="#0077b5" href="#" />
//               <SocialBtn icon={FaInstagram} bg="#e1306c" href="#" />
//             </div>
//             <h3 className="text-xl font-black text-gray-900 mt-4">
//               Hemanand Vadivel
//             </h3>
//             <p className="text-xs text-gray-500 font-semibold mt-1 max-w-[260px]">
//               Ex- Data Analytics Manager, 8+ Years in Europe, Microsoft
//               Certified, Certified Supply Chain Professional
//             </p>
//             <p className="text-sm text-gray-600 mt-2 max-w-[280px] leading-relaxed">
//               I'm a Mechanical Engineer who transitioned to a full-time Data &
//               Analytics Manager in the UK & Germany. I have delivered 30+
//               analytics projects over 15+ countries and trained professionals at
//               different levels to equip them with valuable analytics skills.
//             </p>
//             <button className="flex items-center gap-2 text-gray-800 text-sm font-bold mt-2 hover:text-blue-600 transition-colors">
//               Read More
//               <span className="w-5 h-5 rounded-full border-2 border-current flex items-center justify-center">
//                 <FiArrowRight size={11} />
//               </span>
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// =========== Above code look or UI design is also good =========

import { FaLinkedinIn, FaYoutube, FaInstagram } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";

// ── Social Button ──────────────────────────────────────────────────────────────
const SocialBtn = ({ icon: Icon, bg, href }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    style={{
      width: "36px",
      height: "36px",
      borderRadius: "50%",
      background: bg,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: "0 2px 8px rgba(0,0,0,0.18)",
      transition: "transform 0.18s ease, box-shadow 0.18s ease",
      textDecoration: "none",
      flexShrink: 0,
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "translateY(-3px) scale(1.1)";
      e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,0,0,0.22)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "none";
      e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.18)";
    }}
  >
    <Icon size={15} color="#fff" />
  </a>
);

// ── Text Block ─────────────────────────────────────────────────────────────────
const TextBlock = ({ name, role, bio, socials, align }) => (
  <div
    style={{
      width: "220px",
      flexShrink: 0,
      display: "flex",
      flexDirection: "column",
      gap: "8px",
      textAlign: align,
      alignItems: align === "right" ? "flex-end" : "flex-start",
    }}
  >
    <h3
      style={{
        fontSize: "20px",
        fontWeight: 900,
        color: "#111",
        lineHeight: 1.3,
        fontFamily: "'Segoe UI', Georgia, sans-serif",
        margin: 0,
      }}
    >
      {name}
    </h3>
    <p
      style={{
        fontSize: "12.5px",
        fontWeight: 600,
        color: "#666",
        lineHeight: 1.5,
        fontFamily: "'Segoe UI', sans-serif",
        margin: 0,
      }}
    >
      {role}
    </p>
    <p
      style={{
        fontSize: "13px",
        color: "#444",
        lineHeight: 1.7,
        fontFamily: "'Segoe UI', sans-serif",
        margin: 0,
        marginTop: "4px",
      }}
    >
      {bio}
    </p>
    <button
      style={{
        display: "flex",
        alignItems: "center",
        gap: "6px",
        color: "#222",
        fontSize: "13px",
        fontWeight: 700,
        background: "none",
        border: "none",
        cursor: "pointer",
        padding: 0,
        marginTop: "6px",
        fontFamily: "'Segoe UI', sans-serif",
        alignSelf: align === "right" ? "flex-end" : "flex-start",
        transition: "color 0.15s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.color = "#1a73e8";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = "#222";
      }}
    >
      Read More <FiArrowRight size={15} />
    </button>
  </div>
);

// ── Image Block (photo + socials) ──────────────────────────────────────────────
const ImageBlock = ({ image, name, socials }) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "16px",
      flexShrink: 0,
    }}
  >
    <img
      src={image}
      alt={name}
      style={{
        width: "220px",
        height: "auto",
        objectFit: "contain",
        filter: "drop-shadow(0 8px 20px rgba(59,59,202,0.18))",
        animation: "floatInstructor 4s ease-in-out infinite",
      }}
    />
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      {socials.map((s, i) => (
        <SocialBtn key={i} icon={s.icon} bg={s.bg} href={s.href} />
      ))}
    </div>
  </div>
);

// ── Main Export ────────────────────────────────────────────────────────────────
export default function MeetInstructors() {
  return (
    <section
      style={{
        width: "100%",
        padding: "15px 0",
        background: "#fff",
        fontFamily: "'Segoe UI', sans-serif",
      }}
    >
      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "0 24px" }}>
        {/* ── Heading ── */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <p
            style={{
              fontFamily: "'Brush Script MT', cursive",
              fontSize: "1.3rem",
              color: "#aaa",
              margin: "0 0 4px",
            }}
          >
            Meet the ones
          </p>
          <h2
            style={{
              display: "inline-block",
              position: "relative",
              fontSize: "clamp(26px, 4vw, 38px)",
              fontWeight: 900,
              color: "#111",
              fontFamily: "'Segoe UI', Georgia, sans-serif",
              lineHeight: 1.2,
              margin: 0,
            }}
          >
            Teaching you
            <span
              style={{
                position: "absolute",
                bottom: "-8px",
                left: 0,
                width: "100%",
                height: "4px",
                background: "#f5c518",
                borderRadius: "2px",
              }}
            />
          </h2>
        </div>

        {/* ── Single row: Text | Image | Image | Text ── */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: "24px",
          }}
        >
          {/* Dhaval — text LEFT */}
          <TextBlock
            name="Jit Roychowdhury"
            role="Data Analyst & Trainer"
            bio="A young and enthusiastic data analyst who turns data into insights, helping our clients make smart, informed decisions through analytics and team collaboration."
            socials={[]}
            align="right"
          />

          {/* Dhaval — image CENTER-LEFT */}
          <ImageBlock
            image="/instructor_bg_3.png"
            name="Jit Roychowdhury"
            socials={[
              { icon: FaLinkedinIn, bg: "#0077b5", href: "#" },
              { icon: FaYoutube, bg: "#ff0000", href: "#" },
            ]}
          />

          {/* Hemanand — image CENTER-RIGHT */}
          <ImageBlock
            image="/instructor_bg_4.png"
            name="Hemanand Vadivel"
            socials={[
              { icon: FaLinkedinIn, bg: "#0077b5", href: "#" },
              { icon: FaInstagram, bg: "#e1306c", href: "#" },
            ]}
          />

          {/* Hemanand — text RIGHT */}
          <TextBlock
            name="Sampan Lahiri"
            role="Technical Head & Data Scientist"
            bio="5+ years of experience, seasoned data scientist and trainer of advanced AI courses, who specializes in modern AI and cloud technologies, creating efficient, secure, and high-performance solutions for our clients."
            socials={[]}
            align="left"
          />
        </div>
      </div>

      <style>{`
        @keyframes floatInstructor {
          0%, 100% { transform: translateY(0px);  }
          50%       { transform: translateY(-8px); }
        }
        @media (max-width: 768px) {
          .instructors-row { flex-direction: column !important; }
        }
      `}</style>
    </section>
  );
}

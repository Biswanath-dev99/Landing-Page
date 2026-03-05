// import { FaPercent } from "react-icons/fa";
// import { IoIosArrowRoundForward } from "react-icons/io";

// // ── Coupon Card ────────────────────────────────────────────────────────────────
// const CouponCard = () => (
//   <div
//     className="absolute flex flex-col items-center justify-center rounded-2xl px-5 py-4 shadow-2xl z-20"
//     style={{
//       background: "linear-gradient(145deg, #7c3aed, #6d28d9)",
//       bottom: "18px",
//       right: "190px",
//       minWidth: "90px",
//       animation: "floatCoupon 3s ease-in-out infinite",
//       border: "2px dashed rgba(255,255,255,0.35)",
//     }}
//   >
//     {/* % icon circle */}
//     <div className="bg-white rounded-full w-8 h-8 flex items-center justify-center mb-2 shadow">
//       <FaPercent size={13} color="#7c3aed" />
//     </div>
//     <span className="text-white font-black text-lg leading-none tracking-tight">
//       ₹7500
//     </span>
//     <span className="text-white font-black text-lg leading-none tracking-tight">
//       OFF
//     </span>

//     <style>{`
//       @keyframes floatCoupon {
//         0%, 100% { transform: translateY(0px) rotate(-3deg); }
//         50%       { transform: translateY(-8px) rotate(-3deg); }
//       }
//     `}</style>
//   </div>
// );

// // ── SVG Chart Line (background decoration) ────────────────────────────────────
// const ChartDecoration = () => (
//   <svg
//     className="absolute right-0 top-0 h-full w-64 opacity-20"
//     viewBox="0 0 260 160"
//     fill="none"
//     xmlns="http://www.w3.org/2000/svg"
//     preserveAspectRatio="xMidYMid meet"
//   >
//     <polyline
//       points="10,130 60,90 100,110 150,50 200,70 250,30"
//       stroke="#a78bfa"
//       strokeWidth="2.5"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//       fill="none"
//     />
//   </svg>
// );

// // ── Main Component ─────────────────────────────────────────────────────────────
// export default function SkillAssessmentBanner() {
//   return (
//     <section className="w-full px-4 py-6">
//       <div
//         className="relative max-w-5xl mx-auto rounded-2xl overflow-hidden flex items-center justify-between"
//         style={{
//           background:
//             "linear-gradient(135deg, #f3f0ff 0%, #ede9fe 60%, #ddd6fe 100%)",
//           minHeight: "160px",
//           padding: "32px 40px 32px 44px",
//         }}
//       >
//         {/* ── Background chart decoration ── */}
//         <ChartDecoration />

//         {/* ── LEFT: Text Content ── */}
//         <div className="flex flex-col gap-3 z-10 max-w-md">
//           <h2
//             className="text-gray-900 font-black leading-tight"
//             style={{
//               fontSize: "clamp(20px, 3vw, 26px)",
//               fontFamily: "'Segoe UI', Georgia, sans-serif",
//             }}
//           >
//             Not sure which path to choose?
//           </h2>

//           <p
//             className="text-gray-600 text-[15px] leading-relaxed"
//             style={{ fontFamily: "'Segoe UI', sans-serif" }}
//           >
//             Take our free Skill Assessment and discover the right
//             <br className="hidden sm:block" /> program tailored for you.
//           </p>

//           {/* CTA Button */}
//           <button
//             className="self-start flex items-center gap-1.5 text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-md"
//             style={{
//               background: "linear-gradient(135deg, #22c55e, #16a34a)",
//               fontFamily: "'Segoe UI', sans-serif",
//               transition: "transform 0.18s ease, box-shadow 0.18s ease",
//             }}
//             onMouseEnter={(e) => {
//               e.currentTarget.style.transform = "translateY(-2px)";
//               e.currentTarget.style.boxShadow =
//                 "0 6px 20px rgba(34,197,94,0.4)";
//             }}
//             onMouseLeave={(e) => {
//               e.currentTarget.style.transform = "translateY(0)";
//               e.currentTarget.style.boxShadow = "";
//             }}
//           >
//             Free Skill Assessment
//             <IoIosArrowRoundForward size={20} />
//           </button>

//           {/* Urgency text */}
//           <p
//             className="text-[13px] italic font-medium"
//             style={{ color: "#7c3aed", fontFamily: "'Segoe UI', sans-serif" }}
//           >
//             Hurry up! Don't miss the exclusive discount ₹7500 on the courses
//           </p>
//         </div>

//         {/* ── RIGHT: Person image + Coupon ── */}
//         <div
//           className="relative hidden sm:flex items-end justify-end h-full shrink-0"
//           style={{ minHeight: "180px", width: "280px" }}
//         >
//           {/* Person image */}
//           <img
//             src="/skill_banner_hero.png"
//             alt="Student thinking"
//             className="absolute bottom-0 right-0 z-10 object-cover object-top rounded-xl"
//             style={{
//               height: "210px",
//               width: "260px",
//               objectPosition: "top center",
//             }}
//           />

//           {/* Floating coupon */}
//           <CouponCard />
//         </div>
//       </div>
//     </section>
//   );
// }

// ==============================================

import { FaPercent } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";

// ── Floating Coupon ────────────────────────────────────────────────────────────
const CouponCard = () => (
  <>
    <div
      className="flex flex-col items-center justify-center shadow-xl shrink-0"
      style={{
        background: "linear-gradient(145deg, #7c3aed, #6d28d9)",
        width: "100px",
        padding: "14px 16px",
        animation: "floatCoupon 3s ease-in-out infinite",
        border: "3px dashed rgba(255,255,255,0.35)",
        borderRadius: "18px",
      }}
    >
      <div className="bg-white rounded-full w-9 h-9 flex items-center justify-center mb-2 shadow-md">
        <FaPercent size={14} color="#7c3aed" />
      </div>
      <span className="text-white font-black text-[17px] leading-tight tracking-tight">
        ₹7500
      </span>
      <span className="text-white font-black text-[17px] leading-tight tracking-tight">
        OFF
      </span>
    </div>
    <style>{`
      @keyframes floatCoupon {
        0%, 100% { transform: translateY(0px)   rotate(-4deg); }
        50%       { transform: translateY(-10px) rotate(-4deg); }
      }
    `}</style>
  </>
);

// ── Faint chart line decoration ────────────────────────────────────────────────
const ChartLine = () => (
  <svg
    className="absolute right-4 top-0 h-full pointer-events-none"
    style={{ width: "220px", opacity: 0.18 }}
    viewBox="0 0 220 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="none"
  >
    <polyline
      points="0,140 50,95 90,115 140,48 180,72 220,28"
      stroke="#8b5cf6"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// ── Main Banner ────────────────────────────────────────────────────────────────
export default function SkillAssessmentBanner() {
  return (
    <section className="w-full px-4 py-6 -mt-18">
      <div
        className="relative max-w-6xl mx-auto rounded-3xl overflow-hidden"
        style={{ background: "#ede9fe", minHeight: "160px" }}
      >
        <ChartLine />

        <div className="flex items-center justify-between w-full px-10 py-8 gap-6">
          {/* ── LEFT: Text content ── */}
          <div className="flex flex-col gap-3 z-10 flex-1 max-w-[420px]">
            <h2
              className="text-gray-900 font-black leading-tight"
              style={{
                fontSize: "clamp(19px, 2.6vw, 25px)",
                fontFamily: "'Segoe UI', Georgia, sans-serif",
              }}
            >
              Not sure which path to choose?
            </h2>

            <p
              className="text-gray-500 text-[14.5px] leading-relaxed"
              style={{ fontFamily: "'Segoe UI', sans-serif" }}
            >
              Take our free Skill Assessment and discover the right
              <br />
              program tailored for you.
            </p>

            {/* Green CTA button */}
            <button
              className="self-start flex items-center gap-2 text-white text-[14px] font-semibold px-5 py-2.5 rounded-lg shadow-md"
              style={{
                background: "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
                fontFamily: "'Segoe UI', sans-serif",
                transition: "transform 0.18s ease, box-shadow 0.18s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow =
                  "0 8px 22px rgba(34,197,94,0.42)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "";
              }}
            >
              Free Skill Assessment
              <FiArrowRight size={16} strokeWidth={2.5} />
            </button>

            {/* Urgency line */}
            <p
              className="text-[12.5px] italic font-semibold"
              style={{ color: "#7c3aed", fontFamily: "'Segoe UI', sans-serif" }}
            >
              Hurry up! Don't miss the exclusive discount ₹7500 on the courses
            </p>
          </div>

          {/* ── RIGHT: Coupon + Hero image ── */}
          <div
            className="hidden sm:flex items-center gap-6 z-10 shrink-0"
            // style={{ height: "200px" }}
          >
            {/* Floating coupon card */}
            <div className="self-center">
              <CouponCard />
            </div>

            {/* Background-removed hero image */}
            <img
              src="/skill_banner_hero.png"
              alt="Student"
              className="h-full w-auto object-contain object-bottom"
              style={{ maxHeight: "300px", maxWidth: "250px" }}
            // style={{height: "210px" , width: "200px"}}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

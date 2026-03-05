// import { useEffect, useRef, useState } from "react";
// import { FiCheck, FiX } from "react-icons/fi";

// const rows = [
//   {
//     point: "Project-based Learning",
//     us: "Real projects you can showcase in your portfolio.",
//     them: "Only recorded videos.",
//   },
//   {
//     point: "Syllabus Quality",
//     us: "Industry-relevant skills that help you crack internships.",
//     them: "Outdated theory-based syllabus.",
//   },
//   {
//     point: "Guidance & Support",
//     us: "Clear roadmap with step-by-step mentorship.",
//     them: "Learn alone, no guidance.",
//   },
//   {
//     point: "Career Outcomes",
//     us: "Resume support, portfolio building, and interview preparation.",
//     them: "Just a certificate at the end.",
//   },
//   {
//     point: "Learning Experience",
//     us: "Beginner-friendly learning that builds real confidence.",
//     them: "Overwhelming content with no clarity.",
//   },
// ];

// // ── Intersection Observer hook ─────────────────────────────────────────────────
// function useInView(threshold = 0.15) {
//   const ref = useRef(null);
//   const [inView, setInView] = useState(false);
//   useEffect(() => {
//     const el = ref.current;
//     if (!el) return;
//     const obs = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setInView(true);
//           obs.disconnect();
//         }
//       },
//       { threshold },
//     );
//     obs.observe(el);
//     return () => obs.disconnect();
//   }, [threshold]);
//   return [ref, inView];
// }

// // ── Check Icon ─────────────────────────────────────────────────────────────────
// const CheckIcon = ({ animate }) => (
//   <span
//     style={{
//       display: "inline-flex",
//       alignItems: "center",
//       justifyContent: "center",
//       width: "30px",
//       height: "30px",
//       borderRadius: "50%",
//       flexShrink: 0,
//       background: "linear-gradient(135deg, #5a8a2e, #3d6b1a)",
//       boxShadow: "0 2px 6px rgba(74,124,30,0.35)",
//       animation: animate
//         ? "popIn 0.4s cubic-bezier(0.175,0.885,0.32,1.275) both"
//         : "none",
//     }}
//   >
//     <FiCheck size={16} color="#fff" strokeWidth={3} />
//   </span>
// );

// const CrossIcon = () => (
//   <span
//     style={{
//       display: "inline-flex",
//       alignItems: "center",
//       justifyContent: "center",
//       width: "30px",
//       height: "30px",
//       flexShrink: 0,
//     }}
//   >
//     <FiX size={22} color="#bbb" strokeWidth={2.5} />
//   </span>
// );

// // ── Animated Table Row ─────────────────────────────────────────────────────────
// function TableRow({ row, index, sectionVisible }) {
//   const [hovered, setHovered] = useState(false);
//   const delay = `${index * 100}ms`;
//   const visible = sectionVisible;

//   return (
//     <tr
//       onMouseEnter={() => setHovered(true)}
//       onMouseLeave={() => setHovered(false)}
//       style={{
//         borderBottom: "1px solid #e8e8e8",
//         background: hovered ? "#f3f0ff" : index % 2 === 0 ? "#fff" : "#fafafa",
//         transition: "background 0.2s ease",
//         opacity: visible ? 1 : 0,
//         transform: visible ? "translateX(0)" : "translateX(-24px)",
//         animation: visible ? `slideInRow 0.5s ease both` : "none",
//         animationDelay: delay,
//       }}
//     >
//       {/* Point */}
//       <td
//         style={{
//           padding: "22px 20px",
//           fontWeight: 700,
//           fontSize: "14px",
//           color: "#222",
//           fontFamily: "'Segoe UI', sans-serif",
//           borderRight: "1px solid #e8e8e8",
//           minWidth: "160px",
//           background: hovered ? "#ede9fe" : "#fff",
//           transition: "background 0.2s ease",
//         }}
//       >
//         {row.point}
//       </td>

//       {/* Us */}
//       <td
//         style={{
//           padding: "22px 20px",
//           borderRight: "1px solid #e8e8e8",
//           background: hovered ? "#f3f0ff" : "#fff",
//           transition: "background 0.2s ease",
//         }}
//       >
//         <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
//           <CheckIcon animate={visible} />
//           <span
//             style={{
//               fontSize: "13.5px",
//               color: "#333",
//               lineHeight: 1.55,
//               fontFamily: "'Segoe UI', sans-serif",
//             }}
//           >
//             {row.us}
//           </span>
//         </div>
//       </td>

//       {/* Them */}
//       <td
//         style={{
//           padding: "22px 20px",
//           background: hovered ? "#f9f9f9" : "transparent",
//           transition: "background 0.2s ease",
//         }}
//       >
//         <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
//           <CrossIcon />
//           <span
//             style={{
//               fontSize: "13.5px",
//               color: "#aaa",
//               lineHeight: 1.55,
//               fontFamily: "'Segoe UI', sans-serif",
//               textDecoration: "line-through",
//               textDecorationColor: "#ccc",
//             }}
//           >
//             {row.them}
//           </span>
//         </div>
//       </td>
//     </tr>
//   );
// }

// // ── Main Export ────────────────────────────────────────────────────────────────
// export default function ComparisonTable() {
//   const [headingRef, headingVisible] = useInView(0.2);
//   const [tableRef, tableVisible] = useInView(0.1);

//   return (
//     <section
//       style={{
//         width: "100%",
//         padding: "64px 24px 80px",
//         background: "#fff",
//         fontFamily: "'Segoe UI', sans-serif",
//       }}
//     >
//       <div style={{ maxWidth: "960px", margin: "0 auto" }}>
//         {/* ── Heading block ── */}
//         <div
//           ref={headingRef}
//           style={{
//             textAlign: "center",
//             marginBottom: "36px",
//             opacity: headingVisible ? 1 : 0,
//             transform: headingVisible ? "translateY(0)" : "translateY(28px)",
//             animation: headingVisible ? "fadeUp 0.6s ease both" : "none",
//           }}
//         >
//           <h2
//             style={{
//               fontSize: "clamp(22px, 3.5vw, 32px)",
//               fontWeight: 900,
//               color: "#111",
//               lineHeight: 1.35,
//               margin: "0 0 28px",
//               fontFamily: "'Segoe UI', Georgia, sans-serif",
//               maxWidth: "560px",
//               marginLeft: "auto",
//               marginRight: "auto",
//             }}
//           >
//             Why learn with us — and what makes us different
//           </h2>

//           {/* CTA */}
//           <button
//             style={{
//               background: "#7c3aed",
//               color: "#fff",
//               fontWeight: 700,
//               fontSize: "13px",
//               letterSpacing: "0.12em",
//               textTransform: "uppercase",
//               padding: "15px 40px",
//               borderRadius: "8px",
//               border: "none",
//               cursor: "pointer",
//               fontFamily: "'Segoe UI', sans-serif",
//               transition:
//                 "transform 0.18s ease, box-shadow 0.18s ease, background 0.18s ease",
//               boxShadow: "0 4px 16px rgba(124,58,237,0.35)",
//               animation: headingVisible ? "fadeUp 0.6s 0.2s ease both" : "none",
//               opacity: headingVisible ? 1 : 0,
//             }}
//             onMouseEnter={(e) => {
//               e.currentTarget.style.transform = "translateY(-3px) scale(1.03)";
//               e.currentTarget.style.boxShadow =
//                 "0 10px 28px rgba(124,58,237,0.5)";
//               e.currentTarget.style.background = "#6d28d9";
//             }}
//             onMouseLeave={(e) => {
//               e.currentTarget.style.transform = "none";
//               e.currentTarget.style.boxShadow =
//                 "0 4px 16px rgba(124,58,237,0.35)";
//               e.currentTarget.style.background = "#7c3aed";
//             }}
//           >
//             Enroll Now — It's Free
//           </button>
//         </div>

//         {/* ── Table ── */}
//         <div
//           ref={tableRef}
//           style={{
//             border: "1px solid #e0e0e0",
//             borderRadius: "12px",
//             overflow: "hidden",
//             boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
//             marginTop: "40px",
//             opacity: tableVisible ? 1 : 0,
//             animation: tableVisible ? "fadeUp 0.5s ease both" : "none",
//           }}
//         >
//           <table style={{ width: "100%", borderCollapse: "collapse" }}>
//             <thead>
//               <tr style={{ borderBottom: "2px solid #e0e0e0" }}>
//                 <th
//                   style={{
//                     padding: "18px 20px",
//                     background: "#fff",
//                     borderRight: "1px solid #e0e0e0",
//                     width: "180px",
//                   }}
//                 />

//                 {/* Us header */}
//                 <th
//                   style={{
//                     padding: "18px 24px",
//                     background: "#fff",
//                     borderRight: "1px solid #e0e0e0",
//                     textAlign: "left",
//                   }}
//                 >
//                   <div
//                     style={{
//                       display: "flex",
//                       alignItems: "center",
//                       gap: "10px",
//                     }}
//                   >
//                     <span
//                       style={{
//                         display: "inline-flex",
//                         alignItems: "center",
//                         justifyContent: "center",
//                         width: "28px",
//                         height: "28px",
//                         borderRadius: "50%",
//                         background: "linear-gradient(135deg, #5a8a2e, #3d6b1a)",
//                         boxShadow: "0 2px 6px rgba(74,124,30,0.3)",
//                         animation: tableVisible
//                           ? "popIn 0.5s 0.3s cubic-bezier(0.175,0.885,0.32,1.275) both"
//                           : "none",
//                       }}
//                     >
//                       <FiCheck size={14} color="#fff" strokeWidth={3} />
//                     </span>
//                     <span
//                       style={{
//                         fontSize: "15px",
//                         fontWeight: 800,
//                         color: "#111",
//                         fontFamily: "'Segoe UI', Georgia, sans-serif",
//                       }}
//                     >
//                       Us (Codebasics)
//                     </span>
//                   </div>
//                 </th>

//                 {/* Them header */}
//                 <th
//                   style={{
//                     padding: "18px 24px",
//                     background: "#fff",
//                     textAlign: "left",
//                   }}
//                 >
//                   <div
//                     style={{
//                       display: "flex",
//                       alignItems: "center",
//                       gap: "10px",
//                     }}
//                   >
//                     <span
//                       style={{
//                         display: "inline-flex",
//                         alignItems: "center",
//                         justifyContent: "center",
//                         width: "28px",
//                         height: "28px",
//                       }}
//                     >
//                       <FiX size={20} color="#bbb" strokeWidth={2.5} />
//                     </span>
//                     <span
//                       style={{
//                         fontSize: "15px",
//                         fontWeight: 800,
//                         color: "#999",
//                         fontFamily: "'Segoe UI', Georgia, sans-serif",
//                       }}
//                     >
//                       Others
//                     </span>
//                   </div>
//                 </th>
//               </tr>
//             </thead>

//             <tbody>
//               {rows.map((row, i) => (
//                 <TableRow
//                   key={i}
//                   row={row}
//                   index={i}
//                   sectionVisible={tableVisible}
//                 />
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* ── Keyframes ── */}
//       <style>{`
//         @keyframes fadeUp {
//           from { opacity: 0; transform: translateY(28px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }
//         @keyframes slideInRow {
//           from { opacity: 0; transform: translateX(-20px); }
//           to   { opacity: 1; transform: translateX(0); }
//         }
//         @keyframes popIn {
//           0%   { opacity: 0; transform: scale(0.4); }
//           70%  { transform: scale(1.2); }
//           100% { opacity: 1; transform: scale(1); }
//         }
//       `}</style>
//     </section>
//   );
// }

// ====================================================

import { useEffect, useRef, useState } from "react";
import { FiCheck, FiX } from "react-icons/fi";

// ── Data ───────────────────────────────────────────────────────────────────────
const rows = [
  {
    point: "Project-based Learning",
    us: "Real projects you can showcase in your portfolio.",
    them: "Only recorded videos.",
  },
  {
    point: "Syllabus Quality",
    us: "Industry-relevant skills that help you crack internships.",
    them: "Outdated theory-based syllabus.",
  },
  {
    point: "Guidance & Support",
    us: "Clear roadmap with step-by-step mentorship.",
    them: "Learn alone, no guidance.",
  },
  {
    point: "Career Outcomes",
    us: "Resume support, portfolio building, and interview preparation.",
    them: "Just a certificate at the end.",
  },
  {
    point: "Learning Experience",
    us: "Beginner-friendly learning that builds real confidence.",
    them: "Overwhelming content with no clarity.",
  },
];

// ── Intersection Observer hook ─────────────────────────────────────────────────
function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

// ── Icons ──────────────────────────────────────────────────────────────────────
const CheckIcon = ({ animate, delay = "0ms" }) => (
  <span
    className="inline-flex items-center justify-center w-7 h-7 rounded-full shrink-0 shadow-md"
    style={{
      background: "linear-gradient(135deg, #5a8a2e, #3d6b1a)",
      animation: animate
        ? `popIn 0.4s cubic-bezier(0.175,0.885,0.32,1.275) ${delay} both`
        : "none",
    }}
  >
    <FiCheck size={14} color="#fff" strokeWidth={3} />
  </span>
);

const CrossIcon = () => (
  <span className="inline-flex items-center justify-center w-7 h-7 shrink-0">
    <FiX size={20} color="#bbb" strokeWidth={2.5} />
  </span>
);

// ── Table Row (desktop) ────────────────────────────────────────────────────────
function TableRow({ row, index, visible }) {
  const [hovered, setHovered] = useState(false);
  const delay = `${index * 90}ms`;

  return (
    <tr
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="border-b border-gray-200 transition-colors duration-200"
      style={{
        background: hovered ? "#f3f0ff" : index % 2 === 0 ? "#fff" : "#fafafa",
        opacity: visible ? 1 : 0,
        animation: visible ? `slideInRow 0.5s ease ${delay} both` : "none",
      }}
    >
      {/* Point label */}
      <td
        className="px-5 py-5 text-sm font-bold text-gray-800 border-r border-gray-200 transition-colors duration-200"
        style={{ background: hovered ? "#ede9fe" : "#fff", minWidth: "140px" }}
      >
        {row.point}
      </td>

      {/* Us */}
      <td
        className="px-5 py-5 border-r border-gray-200 transition-colors duration-200"
        style={{ background: hovered ? "#f3f0ff" : "#fff" }}
      >
        <div className="flex items-start gap-3">
          <CheckIcon animate={visible} delay={`${index * 90 + 150}ms`} />
          <span className="text-[13.5px] text-gray-700 leading-relaxed">
            {row.us}
          </span>
        </div>
      </td>

      {/* Them */}
      <td
        className="px-5 py-5 transition-colors duration-200"
        style={{ background: hovered ? "#f9f8ff" : "transparent" }}
      >
        <div className="flex items-start gap-3">
          <CrossIcon />
          <span
            className="text-[13.5px] text-gray-400 leading-relaxed"
            style={{
              textDecoration: "line-through",
              textDecorationColor: "#ccc",
            }}
          >
            {row.them}
          </span>
        </div>
      </td>
    </tr>
  );
}

// ── Mobile Card ────────────────────────────────────────────────────────────────
function MobileCard({ row, index, visible }) {
  const delay = `${index * 100}ms`;
  return (
    <div
      className="rounded-xl border border-gray-200 overflow-hidden shadow-sm"
      style={{
        opacity: visible ? 1 : 0,
        animation: visible ? `fadeUp 0.5s ease ${delay} both` : "none",
      }}
    >
      {/* Point label header */}
      <div className="bg-purple-50 border-b border-purple-100 px-4 py-3">
        <span className="text-sm font-black text-purple-700">{row.point}</span>
      </div>

      {/* Us row */}
      <div className="flex items-start gap-3 px-4 py-4 bg-white border-b border-gray-100">
        <CheckIcon animate={visible} delay={`${index * 100 + 200}ms`} />
        <div>
          <p className="text-[11px] font-bold text-green-700 uppercase tracking-wider mb-1">
            Us
          </p>
          <p className="text-[13px] text-gray-700 leading-relaxed">{row.us}</p>
        </div>
      </div>

      {/* Them row */}
      <div className="flex items-start gap-3 px-4 py-4 bg-gray-50">
        <CrossIcon />
        <div>
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">
            Others
          </p>
          <p
            className="text-[13px] text-gray-400 leading-relaxed"
            style={{
              textDecoration: "line-through",
              textDecorationColor: "#ccc",
            }}
          >
            {row.them}
          </p>
        </div>
      </div>
    </div>
  );
}

// ── Main Export ────────────────────────────────────────────────────────────────
export default function ComparisonTable() {
  const [headingRef, headingVisible] = useInView(0.2);
  const [tableRef, tableVisible] = useInView(0.1);

  return (
    <section className="w-full py-10 mt-6 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        {/* ── Heading ── */}
        <div
          ref={headingRef}
          className="text-center mb-10"
          style={{
            opacity: headingVisible ? 1 : 0,
            animation: headingVisible ? "fadeUp 0.6s ease both" : "none",
          }}
        >
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 leading-snug max-w-xl mx-auto mb-6"
            style={{ fontFamily: "'Segoe UI', Georgia, sans-serif" }}
          >
            Why learn with us — and what makes us different
          </h2>

          <button
            className="inline-flex items-center gap-2 text-white text-xs sm:text-sm font-bold uppercase tracking-widest px-8 py-4 rounded-lg shadow-lg transition-all duration-200 hover:scale-105 active:scale-95"
            style={{
              background: "#7c3aed",
              letterSpacing: "0.12em",
              animation: headingVisible
                ? "fadeUp 0.6s 0.15s ease both"
                : "none",
              opacity: headingVisible ? 1 : 0,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#6d28d9";
              e.currentTarget.style.boxShadow =
                "0 10px 28px rgba(124,58,237,0.5)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#7c3aed";
              e.currentTarget.style.boxShadow = "";
            }}
          >
            Enroll Now — It's Free
          </button>
        </div>

        {/* ── DESKTOP: Table (hidden on mobile) ── */}
        <div
          ref={tableRef}
          className="hidden md:block rounded-2xl border border-gray-200 overflow-hidden shadow-md mt-10"
          style={{
            opacity: tableVisible ? 1 : 0,
            animation: tableVisible ? "fadeUp 0.5s ease both" : "none",
          }}
        >
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-200">
                {/* Empty corner */}
                <th className="px-5 py-5 bg-white border-r border-gray-200 w-44" />

                {/* Us header */}
                <th className="px-6 py-5 bg-white border-r border-gray-200 text-left">
                  <div className="flex items-center gap-3">
                    <span
                      className="inline-flex items-center justify-center w-7 h-7 rounded-full shadow-md shrink-0"
                      style={{
                        background: "linear-gradient(135deg, #5a8a2e, #3d6b1a)",
                        animation: tableVisible
                          ? "popIn 0.5s 0.3s cubic-bezier(0.175,0.885,0.32,1.275) both"
                          : "none",
                      }}
                    >
                      <FiCheck size={13} color="#fff" strokeWidth={3} />
                    </span>
                    <span
                      className="text-base font-black text-gray-900"
                      style={{ fontFamily: "'Segoe UI', Georgia, sans-serif" }}
                    >
                      Us (Codebasics)
                    </span>
                  </div>
                </th>

                {/* Them header */}
                <th className="px-6 py-5 bg-white text-left">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center justify-center w-7 h-7 shrink-0">
                      <FiX size={20} color="#bbb" strokeWidth={2.5} />
                    </span>
                    <span
                      className="text-base font-black text-gray-400"
                      style={{ fontFamily: "'Segoe UI', Georgia, sans-serif" }}
                    >
                      Others
                    </span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <TableRow key={i} row={row} index={i} visible={tableVisible} />
              ))}
            </tbody>
          </table>
        </div>

        {/* ── MOBILE: Cards (hidden on desktop) ── */}
        <div ref={tableRef} className="flex flex-col gap-4 md:hidden mt-6">
          {/* Column labels pill */}
          <div className="flex items-center justify-center gap-4 mb-2">
            <span className="flex items-center gap-1.5 text-xs font-bold text-green-700 bg-green-50 border border-green-200 px-3 py-1.5 rounded-full">
              <FiCheck size={12} strokeWidth={3} /> Us
            </span>
            <span className="flex items-center gap-1.5 text-xs font-bold text-gray-400 bg-gray-100 border border-gray-200 px-3 py-1.5 rounded-full">
              <FiX size={12} strokeWidth={2.5} /> Others
            </span>
          </div>

          {rows.map((row, i) => (
            <MobileCard key={i} row={row} index={i} visible={tableVisible} />
          ))}
        </div>
      </div>

      {/* ── Keyframes ── */}
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInRow {
          from { opacity: 0; transform: translateX(-18px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes popIn {
          0%   { opacity: 0; transform: scale(0.3); }
          70%  { transform: scale(1.25); }
          100% { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </section>
  );
}

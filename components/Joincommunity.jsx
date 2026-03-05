// import { useState, useRef, useEffect } from "react";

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

// export default function JoinCommunity() {
//   const [email, setEmail] = useState("");
//   const [focused, setFocused] = useState(false);
//   const [ref, visible] = useInView(0.2);

//   return (
//     <section className="relative w-full bg-white overflow-hidden">
//       {/* ── Dark diagonal band at top ── */}
//       <div
//         className="absolute top-0 left-0 w-full"
//         style={{
//           height: "90px",
//           background:
//             "linear-gradient(135deg, #0f0c29 0%, #1e1b4b 60%, #312e81 100%)",
//           clipPath: "polygon(0 0, 100% 0, 100% 55%, 0 100%)",
//           zIndex: 0,
//         }}
//       />

//       {/* ── Content ── */}
//       <div
//         ref={ref}
//         className="relative z-10 flex flex-col items-center text-center px-6 pt-24 pb-16"
//         style={{
//           opacity: visible ? 1 : 0,
//           animation: visible ? "fadeUp 0.65s ease both" : "none",
//         }}
//       >
//         {/* Script subtitle */}
//         <p
//           className="text-gray-400 mb-1"
//           style={{
//             fontFamily: "'Brush Script MT', 'Dancing Script', cursive",
//             fontSize: "1.4rem",
//             animation: visible ? "fadeUp 0.6s 0.05s ease both" : "none",
//             opacity: visible ? 1 : 0,
//           }}
//         >
//           Stay Connected
//         </p>

//         {/* Main heading */}
//         <h2
//           className="text-3xl sm:text-4xl md:text-[42px] font-black text-gray-900 leading-tight mb-3"
//           style={{
//             fontFamily: "'Segoe UI', Georgia, sans-serif",
//             animation: visible ? "fadeUp 0.6s 0.12s ease both" : "none",
//             opacity: visible ? 1 : 0,
//           }}
//         >
//           Join Our Community
//         </h2>

//         {/* Sub-text */}
//         <p
//           className="text-gray-500 text-sm sm:text-[15px] mb-8"
//           style={{
//             fontFamily: "'Segoe UI', sans-serif",
//             animation: visible ? "fadeUp 0.6s 0.2s ease both" : "none",
//             opacity: visible ? 1 : 0,
//           }}
//         >
//           Get the latest updates about industry-related news
//         </p>

//         {/* Email form */}
//         <div
//           className="flex items-stretch w-full max-w-lg rounded-lg overflow-hidden shadow-md"
//           style={{
//             border: focused ? "1.5px solid #3b82f6" : "1.5px solid #d1d5db",
//             transition: "border-color 0.2s ease, box-shadow 0.2s ease",
//             boxShadow: focused
//               ? "0 0 0 3px rgba(59,130,246,0.15)"
//               : "0 2px 10px rgba(0,0,0,0.07)",
//             animation: visible ? "fadeUp 0.6s 0.28s ease both" : "none",
//             opacity: visible ? 1 : 0,
//           }}
//         >
//           <input
//             type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             onFocus={() => setFocused(true)}
//             onBlur={() => setFocused(false)}
//             placeholder="Enter Email"
//             className="flex-1 px-5 py-3.5 text-sm text-gray-700 bg-white placeholder-gray-400 outline-none"
//             style={{ fontFamily: "'Segoe UI', sans-serif", minWidth: 0 }}
//           />
//           <button
//             className="px-6 py-3.5 text-white text-sm font-semibold shrink-0 transition-all duration-200"
//             style={{
//               background: "linear-gradient(135deg, #3b82f6, #2563eb)",
//               fontFamily: "'Segoe UI', sans-serif",
//               letterSpacing: "0.02em",
//             }}
//             onMouseEnter={(e) => {
//               e.currentTarget.style.background =
//                 "linear-gradient(135deg, #2563eb, #1d4ed8)";
//               e.currentTarget.style.transform = "scale(1.03)";
//             }}
//             onMouseLeave={(e) => {
//               e.currentTarget.style.background =
//                 "linear-gradient(135deg, #3b82f6, #2563eb)";
//               e.currentTarget.style.transform = "scale(1)";
//             }}
//           >
//             Join Now
//           </button>
//         </div>
//       </div>

//       {/* ── Keyframes ── */}
//       <style>{`
//         @keyframes fadeUp {
//           from { opacity: 0; transform: translateY(22px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }
//       `}</style>
//     </section>
//   );
// }

// ==================================================

import { useState, useRef, useEffect } from "react";

function useInView(threshold = 0.15) {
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

export default function JoinCommunity() {
  const [email, setEmail] = useState("");
  const [focused, setFocused] = useState(false);
  const [topRef, topVisible] = useInView(0.2);
  const [bottomRef, bottomVisible] = useInView(0.2);

  return (
    <section className="w-full bg-white">
      {/* ════════════════════════════════════════
          PART 1 — Join Our Community
      ════════════════════════════════════════ */}
      <div className="relative overflow-hidden">
        {/* Dark diagonal band */}
        <div
          className="absolute top-0 left-0 w-full"
          style={{
            height: "90px",
            background:
              "linear-gradient(135deg, #0f0c29 0%, #1e1b4b 60%, #312e81 100%)",
            clipPath: "polygon(0 0, 100% 0, 100% 55%, 0 100%)",
            zIndex: 0,
          }}
        />

        <div
          ref={topRef}
          className="relative z-10 flex flex-col items-center text-center px-6 pt-24 pb-16"
          style={{
            opacity: topVisible ? 1 : 0,
            animation: topVisible ? "fadeUp 0.65s ease both" : "none",
          }}
        >
          <p
            className="text-gray-400 mb-1"
            style={{
              fontFamily: "'Brush Script MT', 'Dancing Script', cursive",
              fontSize: "1.4rem",
              animation: topVisible ? "fadeUp 0.6s 0.05s ease both" : "none",
              opacity: topVisible ? 1 : 0,
            }}
          >
            Stay Connected
          </p>

          <h2
            className="text-3xl sm:text-4xl md:text-[42px] font-black text-gray-900 leading-tight mb-3"
            style={{
              fontFamily: "'Segoe UI', Georgia, sans-serif",
              animation: topVisible ? "fadeUp 0.6s 0.12s ease both" : "none",
              opacity: topVisible ? 1 : 0,
            }}
          >
            Join Our Community
          </h2>

          <p
            className="text-gray-500 text-sm sm:text-[15px] mb-8"
            style={{
              fontFamily: "'Segoe UI', sans-serif",
              animation: topVisible ? "fadeUp 0.6s 0.2s ease both" : "none",
              opacity: topVisible ? 1 : 0,
            }}
          >
            Get the latest updates about industry-related news
          </p>

          {/* Email form */}
          <div
            className="flex items-stretch w-full max-w-lg rounded-lg overflow-hidden shadow-md"
            style={{
              border: focused ? "1.5px solid #3b82f6" : "1.5px solid #d1d5db",
              transition: "border-color 0.2s ease, box-shadow 0.2s ease",
              boxShadow: focused
                ? "0 0 0 3px rgba(59,130,246,0.15)"
                : "0 2px 10px rgba(0,0,0,0.07)",
              animation: topVisible ? "fadeUp 0.6s 0.28s ease both" : "none",
              opacity: topVisible ? 1 : 0,
            }}
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder="Enter Email"
              className="flex-1 px-5 py-3.5 text-sm text-gray-700 bg-white placeholder-gray-400 outline-none"
              style={{ fontFamily: "'Segoe UI', sans-serif", minWidth: 0 }}
            />
            <button
              className="px-6 py-3.5 text-white text-sm font-semibold shrink-0"
              style={{
                background: "linear-gradient(135deg, #3b82f6, #2563eb)",
                fontFamily: "'Segoe UI', sans-serif",
                letterSpacing: "0.02em",
                transition: "background 0.18s ease, transform 0.18s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background =
                  "linear-gradient(135deg, #2563eb, #1d4ed8)";
                e.currentTarget.style.transform = "scale(1.03)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background =
                  "linear-gradient(135deg, #3b82f6, #2563eb)";
                e.currentTarget.style.transform = "scale(1)";
              }}
            >
              Join Now
            </button>
          </div>
        </div>
      </div>

      {/* ── Divider ── */}
      <div className="w-full h-px bg-gray-100" />

      {/* ════════════════════════════════════════
          PART 2 — Why Take Action Today?
      ════════════════════════════════════════ */}
      <div
        ref={bottomRef}
        className="flex flex-col items-center text-center px-6 py-20"
        style={{
          opacity: bottomVisible ? 1 : 0,
          animation: bottomVisible ? "fadeUp 0.65s ease both" : "none",
        }}
      >
        <h2
          className="text-3xl sm:text-4xl md:text-[42px] font-black text-gray-900 leading-snug max-w-2xl mb-5"
          style={{
            fontFamily: "'Segoe UI', Georgia, sans-serif",
            animation: bottomVisible ? "fadeUp 0.6s 0.08s ease both" : "none",
            opacity: bottomVisible ? 1 : 0,
          }}
        >
          Why Take Action Today?
        </h2>

        <p
          className="text-gray-500 text-sm sm:text-[15px] leading-relaxed max-w-lg mb-2"
          style={{
            fontFamily: "'Segoe UI', sans-serif",
            animation: bottomVisible ? "fadeUp 0.6s 0.16s ease both" : "none",
            opacity: bottomVisible ? 1 : 0,
          }}
        >
          The earlier you start, the further ahead you'll be. Don't wait until
          placements to realize you needed real skills.
        </p>

        <p
          className="text-gray-800 text-sm sm:text-[15px] font-bold mb-10"
          style={{
            fontFamily: "'Segoe UI', sans-serif",
            animation: bottomVisible ? "fadeUp 0.6s 0.22s ease both" : "none",
            opacity: bottomVisible ? 1 : 0,
          }}
        >
          Start now. Stay ahead.
        </p>

        {/* CTA button */}
        <button
          className="text-white text-xs sm:text-sm font-bold uppercase tracking-widest px-14 py-4 rounded-lg shadow-lg"
          style={{
            background: "#7c3aed",
            letterSpacing: "0.13em",
            fontFamily: "'Segoe UI', sans-serif",
            animation: bottomVisible ? "fadeUp 0.6s 0.3s ease both" : "none",
            opacity: bottomVisible ? 1 : 0,
            transition:
              "transform 0.18s ease, box-shadow 0.18s ease, background 0.18s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-3px) scale(1.03)";
            e.currentTarget.style.boxShadow =
              "0 12px 30px rgba(124,58,237,0.45)";
            e.currentTarget.style.background = "#6d28d9";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "none";
            e.currentTarget.style.boxShadow = "";
            e.currentTarget.style.background = "#7c3aed";
          }}
        >
          Get Started Today
        </button>
      </div>

      {/* ── Keyframes ── */}
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}

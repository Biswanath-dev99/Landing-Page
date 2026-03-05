import { useState, useRef, useEffect } from "react";
import { FiChevronDown } from "react-icons/fi";

// ── Data ───────────────────────────────────────────────────────────────────────
const faqs = [
  {
    q: "Do I need prior coding knowledge to join?",
    a: "No. Our programs start from the basics and gradually move to advanced concepts. Even complete beginners can follow along.",
  },
  {
    q: "Will this actually help me get internships or jobs?",
    a: "Yes. We focus on real-world projects, practical skills, and portfolio building — the things recruiters actually look for.",
  },
  {
    q: "How is this different from YouTube or free courses?",
    a: "Free content gives information. We provide structured learning, guided projects, mentorship, and career-focused outcomes.",
  },
  {
    q: "How much time do I need to dedicate?",
    a: "You can learn at your own pace. Most students spend 5–10 hours per week building projects and practicing.",
  },
  {
    q: "Is this suitable for school students (13+) as well?",
    a: "Yes. We have beginner-friendly pathways designed for school students and more advanced tracks for college students.",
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

// ── Single FAQ Item ────────────────────────────────────────────────────────────
function FAQItem({ item, index, isOpen, onToggle, sectionVisible }) {
  const contentRef = useRef(null);
  const [height, setHeight] = useState(0);
  const delay = `${index * 80}ms`;

  useEffect(() => {
    if (contentRef.current) {
      setHeight(isOpen ? contentRef.current.scrollHeight : 0);
    }
  }, [isOpen]);

  return (
    <div
      className="border-b border-gray-200 last:border-b-0"
      style={{
        opacity: sectionVisible ? 1 : 0,
        animation: sectionVisible
          ? `faqSlideIn 0.5s ease ${delay} both`
          : "none",
      }}
    >
      {/* Question row */}
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 text-left group focus:outline-none"
      >
        <span
          className="text-sm sm:text-[15px] font-bold pr-4 transition-colors duration-200"
          style={{
            color: isOpen ? "#1e1b4b" : "#1e1b4b",
            fontFamily: "'Segoe UI', Georgia, sans-serif",
          }}
        >
          {item.q}
        </span>

        {/* Chevron icon */}
        <span
          className="shrink-0 w-7 h-7 flex items-center justify-center rounded-full transition-colors duration-200"
          style={{
            background: isOpen ? "#1e1b4b" : "transparent",
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.3s ease, background 0.2s ease",
          }}
        >
          <FiChevronDown
            size={16}
            strokeWidth={2.5}
            color={isOpen ? "#fff" : "#1e1b4b"}
          />
        </span>
      </button>

      {/* Answer — animated height */}
      <div
        style={{
          height: `${height}px`,
          overflow: "hidden",
          transition: "height 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        <div ref={contentRef} className="pb-5">
          <p
            className="text-sm text-gray-500 leading-relaxed"
            style={{ fontFamily: "'Segoe UI', sans-serif" }}
          >
            {item.a}
          </p>
        </div>
      </div>
    </div>
  );
}

// ── Main Export ────────────────────────────────────────────────────────────────
export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const [headingRef, headingVisible] = useInView(0.2);
  const [listRef, listVisible] = useInView(0.1);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="w-full bg-white py-10 px-4">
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
            className="text-2xl sm:text-3xl md:text-[34px] font-black text-[#1e1b4b] leading-snug"
            style={{ fontFamily: "'Segoe UI', Georgia, sans-serif" }}
          >
            Frequently Asked Questions
          </h2>
          {/* Underline accent */}
          <div
            className="mx-auto mt-3 rounded-full"
            style={{
              width: "60px",
              height: "4px",
              background: "#f5c518",
              animation: headingVisible
                ? "scaleIn 0.5s 0.3s ease both"
                : "none",
              opacity: headingVisible ? 1 : 0,
            }}
          />
        </div>

        {/* ── FAQ List ── */}
        <div
          ref={listRef}
          className="rounded-2xl border border-gray-200 shadow-sm overflow-hidden px-5 sm:px-8"
          style={{
            opacity: listVisible ? 1 : 0,
            animation: listVisible ? "fadeUp 0.5s 0.1s ease both" : "none",
          }}
        >
          {faqs.map((item, i) => (
            <FAQItem
              key={i}
              item={item}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => toggle(i)}
              sectionVisible={listVisible}
            />
          ))}
        </div>

        {/* ── Still have questions nudge ── */}
        <div
          className="text-center mt-8"
          style={{
            opacity: listVisible ? 1 : 0,
            animation: listVisible ? "fadeUp 0.5s 0.5s ease both" : "none",
          }}
        >
          <p className="text-sm text-gray-400">
            Still have questions?{" "}
            <a
              href="#"
              className="font-semibold underline underline-offset-2 transition-colors duration-150"
              style={{ color: "#7c3aed" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#5b21b6";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#7c3aed";
              }}
            >
              Contact us
            </a>
          </p>
        </div>
      </div>

      {/* ── Keyframes ── */}
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes faqSlideIn {
          from { opacity: 0; transform: translateX(-16px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scaleX(0); }
          to   { opacity: 1; transform: scaleX(1); }
        }
      `}</style>
    </section>
  );
}

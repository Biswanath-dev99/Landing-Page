import { useState, useEffect } from "react";
import { IoClose } from "react-icons/io5";
import { FiArrowRight } from "react-icons/fi";
import { BsLightningChargeFill } from "react-icons/bs";

// ─── POPUP CONTENT DATA (from PDF) ────────────────────────────────────────────
const popupData = [
  {
    id: 1,
    tag: "Section 1",
    title: "Stop Being Just Another Student in the Crowd",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900&q=80",
    paragraphs: [
      "Most students are collecting certificates and hoping placements will work out. But recruiters don't hire based on marks — they hire based on skills and projects.",
      "We help you build real AI and tech projects that make your resume stand out. So when internship season starts, you're not confused — you're ready.",
    ],
    bullets: [],
    cta: "Start Building Today",
  },
  {
    id: 2,
    tag: "Section 2",
    title: "Don't Graduate With Regret",
    image:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=900&q=80",
    paragraphs: [
      "Four years go fast. Many students realize in their final year that they don't have real skills — only theory.",
      "Our courses are designed to make you industry-ready while you're still in college. By the time others start preparing, you'll already have projects, confidence, and clarity.",
    ],
    bullets: [],
    cta: "Secure Your Future Now",
  },
  {
    id: 3,
    tag: "Section 3",
    title: "Learn What Companies Actually Expect",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&q=80",
    paragraphs: [
      "A college syllabus is often outdated. Companies expect hands-on skills, problem-solving ability, and practical exposure.",
      "That's exactly what we focus on:",
      `So instead of saying "I know the basics," you can confidently say, "I've built this."`,
    ],
    bullets: [
      "Real-world projects",
      "Step-by-step mentorship",
      "Practical AI & tech training",
      "Portfolio-ready work",
    ],
    cta: "Become Internship-Ready",
  },
];

// ─── CARD DATA ─────────────────────────────────────────────────────────────────
const sections = [
  {
    id: 1,
    layout: "image-left",
    tag: "DREAM OUTCOME SUMMARY",
    heading: "Start Building Today",
    description:
      "Recruiters don't hire based on marks — they hire based on skills and projects. Build real AI and tech projects that make your resume stand out before internship season begins.",
    cta: "MAIN ACTION TO TAKE",
    imagePlaceholder: "/valueprop1.png",
  },
  {
    id: 2,
    layout: "image-right",
    tag: "DREAM OUTCOME SUMMARY",
    heading: "Secure Your Future Now",
    description:
      "Four years go fast. Our courses make you industry-ready while you're still in college — so by the time others start preparing, you already have projects, confidence, and clarity.",
    cta: "MAIN ACTION TO TAKE",
    imagePlaceholder: "/valueprop2.png",
  },
  {
    id: 3,
    layout: "image-left",
    tag: "DREAM OUTCOME SUMMARY",
    heading: "Become Internship-Ready",
    description:
      'Companies expect hands-on skills, not just theory. We focus on real-world projects, step-by-step mentorship, and practical AI training — so you can say "I\'ve built this," not just "I know the basics."',
    cta: "MAIN ACTION TO TAKE",
    imagePlaceholder: "/valueprop3.png",
  },
];

// ─── POPUP COMPONENT ───────────────────────────────────────────────────────────
function Popup({ data, onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div
      style={{
        animation: "fadeInOverlay 0.25s ease forwards",
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        style={{
          animation: "slideUpModal 0.3s cubic-bezier(0.16,1,0.3,1) forwards",
          maxHeight: "90vh",
        }}
        className="relative bg-white w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl flex flex-col"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-white/90 hover:bg-gray-100 rounded-full p-2 shadow-md transition-all duration-200 hover:scale-110"
        >
          <IoClose size={22} className="text-gray-700" />
        </button>

        {/* Hero image */}
        <div className="relative h-56 w-full shrink-0 overflow-hidden">
          <img
            src={data.image}
            alt={data.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <span className="absolute bottom-4 left-6 text-xs font-bold tracking-widest text-blue-300 uppercase">
            {data.tag}
          </span>
        </div>

        {/* Content */}
        <div
          className="p-8 overflow-y-auto"
          style={{ maxHeight: "calc(90vh - 224px)" }}
        >
          <h2
            className="text-2xl font-black text-gray-900 mb-5 leading-tight"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            {data.title}
          </h2>

          {data.paragraphs.map((para, i) => (
            <p
              key={i}
              className="text-gray-600 text-[15px] leading-relaxed mb-4"
            >
              {para}
            </p>
          ))}

          {data.bullets.length > 0 && (
            <ul className="mb-4 space-y-2">
              {data.bullets.map((b, i) => (
                <li
                  key={i}
                  className="flex items-center gap-2 text-gray-700 text-[15px]"
                >
                  <BsLightningChargeFill
                    className="text-purple-600 shrink-0"
                    size={14}
                  />
                  {b}
                </li>
              ))}
            </ul>
          )}

          <button className="mt-4 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm tracking-widest uppercase px-7 py-3.5 rounded-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]">
            {data.cta}
            <FiArrowRight size={16} />
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeInOverlay {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes slideUpModal {
          from { opacity: 0; transform: translateY(40px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0)   scale(1); }
        }
      `}</style>
    </div>
  );
}

// ─── IMAGE PLACEHOLDER ─────────────────────────────────────────────────────────
function ImageBox({ src }) {
  return (
    <div className="w-full h-full min-h-[310px] border border-gray-300 rounded-sm overflow-hidden bg-gray-50 flex items-center justify-center relative">
      {src ? (
        <img
          src={src}
          alt="section visual"
          className="w-full h-full object-cover"
        />
      ) : (
        <p
          className="text-center text-gray-500 text-sm px-8 leading-relaxed"
          style={{ fontFamily: "'Georgia', serif" }}
        >
          <strong>Image or video</strong> that complements
          <br />
          and reinforce core value
          <br />
          proposition
        </p>
      )}
    </div>
  );
}

// ─── SINGLE SECTION ────────────────────────────────────────────────────────────
function SectionBlock({ section, onOpenPopup }) {
  const isImageLeft = section.layout === "image-left";

  const TextContent = (
    <div className="flex flex-col justify-center h-full py-8 px-2 md:px-8">
      <p
        className="text-xs font-bold tracking-widest text-gray-500 uppercase mb-3"
        style={{ letterSpacing: "0.15em" }}
      >
        {section.tag}
      </p>
      <h2
        className="text-2xl md:text-3xl font-black text-gray-900 leading-snug mb-4"
        style={{ fontFamily: "'Georgia', serif" }}
      >
        {section.heading}
      </h2>
      <p className="text-gray-500 text-sm leading-relaxed mb-8 max-w-sm">
        {section.description}
      </p>
      <button
        onClick={() => onOpenPopup(section.id)}
        className="self-start bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold tracking-widest uppercase px-8 py-4 rounded-lg transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] shadow-md hover:shadow-blue-300"
        style={{ letterSpacing: "0.12em" }}
      >
        {section.cta}
      </button>
    </div>
  );

  const ImageContent = (
    <div className="w-full h-full min-h-[320px]">
      <ImageBox src={section.imagePlaceholder} />
    </div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-0 md:gap-12 mb-16 md:mb-20 items-center">
      {isImageLeft ? (
        <>
          <div>{ImageContent}</div>
          <div>{TextContent}</div>
        </>
      ) : (
        <>
          <div className="order-2 md:order-1">{TextContent}</div>
          <div className="order-1 md:order-2">{ImageContent}</div>
        </>
      )}
    </div>
  );
}

// ─── MAIN EXPORT ───────────────────────────────────────────────────────────────
export default function ValuePropsSection() {
  const [activePopup, setActivePopup] = useState(null);

  const openPopup = (id) => setActivePopup(id);
  const closePopup = () => setActivePopup(null);

  const currentPopupData = popupData.find((d) => d.id === activePopup);

  return (
    <section className="w-full bg-white py-10 md:py-15">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {sections.map((section) => (
          <SectionBlock
            key={section.id}
            section={section}
            onOpenPopup={openPopup}
          />
        ))}
      </div>

      {activePopup && currentPopupData && (
        <Popup data={currentPopupData} onClose={closePopup} />
      )}
    </section>
  );
}

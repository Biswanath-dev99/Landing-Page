import { useState, useEffect, useRef, useCallback } from "react";
import { IoClose } from "react-icons/io5";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { BsLightningChargeFill } from "react-icons/bs";

// ─── COURSE DATA (from PDF) ────────────────────────────────────────────────────
const courses = [
  {
    id: 1,
    title: "Data Science Foundations",
    badge: "Free",
    shortDesc:
      "This Free Data Science Foundations course offers your knowledge on the introduction to the subject and gives you insights into the different phases of its life cycle...",
    thumbnail:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    popupImage:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80",
    fullDesc:
      "This Free Data Science Foundations course offers your knowledge on the introduction to the subject and gives you insights into the different phases of its life cycle. The course covers topics about various tasks carried out in Data Science and different programming languages that are compatible to work with to accommodate the tasks efficiently, and Machine Learning, contributing to the dynamic behavior of machines and making significant associations with DS. The analytics landscape is another significant component within an organization, which you will learn in the latter part of the course, to understand workflow and asset distribution thoroughly. You will have to take an assessment to test your gain on the subject. The course also provides you with study materials for your reference at any given point after enrolling in it.",
    highlights: [
      "Life cycle of Data Science",
      "Machine Learning basics",
      "Analytics & workflow",
      "Study materials included",
    ],
  },
  {
    id: 2,
    title: "Python for Data Science",
    badge: "Free",
    shortDesc:
      "Python is a popular programming language beneficial for Data Science, and this free course intends to deliver the advantages of utilizing Python for Data Science...",
    thumbnail:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&q=80",
    popupImage:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=900&q=80",
    fullDesc:
      "Python is a popular programming language beneficial for Data Science, and this free course intends to deliver the advantages of utilizing Python for Data Science. First, you will understand Data Science, its architecture, and its components. You will also get information regarding careers in Data Science. Further, you will know why to consider Python and the skills needed to learn Python. Lastly, you will learn about popular Python Packages NumPy and Pandas and go through a hands-on session. Complete the quiz suggested at the end of this course and earn a certificate.",
    highlights: [
      "Data Science architecture",
      "Python for DS careers",
      "NumPy & Pandas",
      "Quiz & certificate",
    ],
  },
  {
    id: 3,
    title: "Python Programming in Hindi",
    badge: "Free",
    shortDesc:
      "Python is an interpreted, high-level, easy-to-learn, powerful programming language and is favored in various fields such as machine learning, data science, etc...",
    thumbnail:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=900&q=80",
    popupImage:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=900&q=80",
    fullDesc:
      "Python is an interpreted, high-level, easy-to-learn, powerful programming language and is favored in various fields such as machine learning, data science, etc., because of its flexible and straightforward syntax, its ability to work with multiple paradigms, and the ease with which it combines with other software components. The comprehensive Python Programming in Hindi course will help you seamlessly understand Python concepts in Hindi better. This course will first guide you in installing Python IDEs and then cover all the basics and advanced concepts ranging from Data Types, Variables and Operators, Functions, Data Structures, Flow control statements, and Object-Oriented Programming. This entire course gives you hands-on experience in coding to gain practical expertise in the subject.",
    highlights: [
      "Hindi language instruction",
      "Data Types & Variables",
      "OOP concepts",
      "Hands-on coding practice",
    ],
  },
  {
    id: 4,
    title: "Introduction to Web Designing",
    badge: "Free",
    shortDesc:
      "Web designing course is a free course that offers an excellent introduction to the world of web designing, ideal for anyone who is interested in learning about web designing...",
    thumbnail:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&q=80",
    popupImage:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?w=900&q=80",
    fullDesc:
      "Web designing course is a free course that offers an excellent introduction to the world of web designing. This course is ideal for anyone who is interested in learning about web designing and wants to gain an understanding of the key concepts and principles involved. The course covers a wide range of topics, starting with an introduction to web designing and its significance in today's digital world. It then goes on to explore the essential elements of website design and planning, including content consideration and user interface/user experience (UI/UX) design. Additionally, the course covers the legal considerations that are necessary to take into account when creating a website. By the end of the course, you will have a solid foundation in web designing, and you will be equipped to create websites that meet the needs and expectations of your clients or business.",
    highlights: [
      "UI/UX fundamentals",
      "Website planning",
      "Legal considerations",
      "Real-world application",
    ],
  },
  {
    id: 5,
    title: "Introduction to Cyber Security",
    badge: "Free",
    shortDesc:
      "Get started on your journey to becoming a cybersecurity expert with our comprehensive Introduction to Cyber Security free course covering basics to advanced topics...",
    thumbnail:
      "https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=600&q=80",
    popupImage:
      "https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=900&q=80",
    fullDesc:
      "Get started on your journey to becoming a cybersecurity expert with our comprehensive Introduction to Cyber Security free course. This course covers everything from the basics of cyber security, including key concepts and popular attacks, to advanced topics such as cryptography, security goals and their implementations, and designing security systems. You will also learn about vulnerabilities such as buffer overflow and participate in a case study on a real-world WhatsApp attack. This course is designed to be hands-on and engaging, with practical projects, case studies, and demonstrations to help you master the skills you need to succeed in the field of cybersecurity.",
    highlights: [
      "Key cyber security concepts",
      "Cryptography & security goals",
      "Buffer overflow vulnerabilities",
      "Real-world case studies",
    ],
  },
  {
    id: 6,
    title: "Introduction to Ethical Hacking",
    badge: "Free",
    shortDesc:
      "This free ethical hacking course is designed to guide you through the ethical hacking process, with hands-on demonstrations to strengthen your understanding...",
    thumbnail:
      "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?w=600&q=80",
    popupImage:
      "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?w=900&q=80",
    fullDesc:
      "This free ethical hacking course is designed to guide you through the ethical hacking process, with hands-on demonstrations to strengthen your understanding. You'll learn key topics such as Web Application, Mobile Application, and Network Application security. You will also learn about the common vulnerabilities, ethical hacking strategies, Android-based attacks, and network attack methodologies. A major focus is on Web Application security, where you'll work with bWAPP to explore its architecture, functionality, and importance. Using Kali Linux, you'll tackle real-world challenges like broken authentication, blind SQL injections, and cross-site scripting vulnerabilities. By the end of the course, you'll have the skills and knowledge to effectively approach ethical hacking across multiple domains.",
    highlights: [
      "Web & Mobile app security",
      "Kali Linux hands-on",
      "SQL injection & XSS",
      "Ethical hacking strategies",
    ],
  },
];

// ─── POPUP ─────────────────────────────────────────────────────────────────────
function CoursePopup({ course, onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{
        background: "rgba(0,0,0,0.55)",
        backdropFilter: "blur(4px)",
        animation: "fadeOverlay 0.22s ease",
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="relative bg-white w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl flex flex-col"
        style={{
          maxHeight: "88vh",
          animation: "slideModal 0.3s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-20 bg-white rounded-full p-1.5 shadow-md hover:bg-gray-100 transition-all duration-150 hover:scale-110"
        >
          <IoClose size={20} className="text-gray-700" />
        </button>

        {/* Hero image */}
        <div className="relative h-52 w-full shrink-0">
          <img
            src={course.popupImage}
            alt={course.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <span className="absolute bottom-4 left-5 text-[12px] font-black tracking-widest text-green-300 uppercase">
            FREE COURSE
          </span>
        </div>

        {/* Body */}
        <div className="p-7 overflow-y-auto flex flex-col gap-4">
          <h2
            className="text-2xl font-black text-gray-900 leading-snug"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            {course.title}
          </h2>

          <p className="text-gray-500 text-[15px] leading-relaxed">
            {course.fullDesc}
          </p>

          {/* Highlights */}
          <ul className="grid grid-cols-2 gap-2">
            {course.highlights.map((h, i) => (
              <li
                key={i}
                className="flex items-center gap-2 text-gray-700 text-[14px]"
              >
                <BsLightningChargeFill
                  size={12}
                  className="text-purple-600 shrink-0"
                />
                {h}
              </li>
            ))}
          </ul>

          {/* Enroll button */}
          <button className="mt-1 self-start bg-purple-600 hover:bg-purple-700 text-white font-bold text-[13px] tracking-widest uppercase px-7 py-3 rounded-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-md">
            Enroll Now
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeOverlay { from { opacity:0 } to { opacity:1 } }
        @keyframes slideModal  { from { opacity:0; transform:translateY(36px) scale(0.97) } to { opacity:1; transform:none } }
      `}</style>
    </div>
  );
}

// ─── COURSE CARD ───────────────────────────────────────────────────────────────
function CourseCard({ course, onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex-shrink-0 bg-white rounded-xl overflow-visible cursor-pointer flex flex-col"
      style={{
        width: "240px",
        border: hovered ? "1.5px solid #1a73e8" : "1.5px solid #e8e8e8",
        boxShadow: hovered
          ? "0 8px 28px rgba(26,115,232,0.13)"
          : "0 2px 10px rgba(0,0,0,0.06)",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        transition: "all 0.2s ease",
      }}
    >
      {/* Thumbnail + Badge wrapper — overflow-visible so badge isn't clipped */}
      <div className="relative w-full" style={{ paddingTop: "56.25%" }}>
        <img
          src={course.thumbnail}
          alt={course.title}
          className="absolute inset-0 w-full h-full object-cover rounded-t-xl"
        />
        {/* Badge is OUTSIDE the overflow-hidden img, inside this visible wrapper */}
        <span
          className="absolute -bottom-3 left-3 bg-white text-gray-800 text-[11px] font-semibold px-2.5 py-0.5 rounded-full z-10"
          style={{ boxShadow: "0 4px 8px rgba(0,0,0,0.1)" }}
        >
          {course.badge}
        </span>
      </div>

      {/* Body */}
      <div className="px-3.5 pt-3 pb-4 flex flex-col gap-2 flex-1 mt-5">
        <h3
          className="text-[16px] font-bold text-gray-900 leading-snug hover:text-blue-600 transition-colors duration-150"
          style={{ fontFamily: "'Segoe UI', sans-serif" }}
        >
          {course.title}
        </h3>
        <p
          className="text-[12px] text-gray-500 leading-relaxed line-clamp-3 mt-1"
          style={{ fontFamily: "'Segoe UI', sans-serif" }}
        >
          {course.shortDesc}
        </p>
      </div>
    </div>
  );
}

// ─── MAIN EXPORT ───────────────────────────────────────────────────────────────
export default function FreeCourses() {
  const [activePopup, setActivePopup] = useState(null);
  const [offset, setOffset] = useState(0);
  const isPaused = useRef(false);
  const timerRef = useRef(null);

  const CARD_W = 240 + 20; // card width + gap
  const MAX_IDX = courses.length - 1;
  const maxOffset = MAX_IDX * CARD_W;

  const slide = useCallback(
    (dir) => {
      setOffset((prev) => {
        const next = prev + dir * CARD_W;
        if (next < 0)
          return maxOffset - ((CARD_W - Math.abs(next % CARD_W)) % CARD_W);
        if (next > maxOffset) return 0;
        return next;
      });
    },
    [CARD_W, maxOffset],
  );

  // Auto-play
  useEffect(() => {
    timerRef.current = setInterval(() => {
      if (!isPaused.current) slide(1);
    }, 2800);
    return () => clearInterval(timerRef.current);
  }, [slide]);

  const visibleCourses = [...courses, ...courses]; // duplicate for seamless feel

  return (
    <section
      className="w-full py-12 bg-white"
      style={{ fontFamily: "'Segoe UI', sans-serif" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* ── Headings ── */}
        <div className="text-center mb-8">
          <p
            className="text-gray-400 text-sm mb-1"
            style={{
              fontFamily: "'Brush Script MT', cursive",
              fontSize: "1.8rem",
            }}
          >
            There's always more
          </p>
          <h2
            className="inline-block font-extrabold text-gray-900 leading-tight relative"
            style={{
              fontSize: "clamp(24px, 4vw, 34px)",
              fontFamily: "'Segoe UI', Georgia, sans-serif",
            }}
          >
            Free Courses
            <span
              className="absolute -bottom-1.5 left-0 w-full h-1 rounded-sm"
              style={{ background: "#f5c518" }}
            />
          </h2>
        </div>

        {/* ── Carousel wrapper ── */}
        <div
          className="relative flex items-center"
          onMouseEnter={() => {
            isPaused.current = true;
          }}
          onMouseLeave={() => {
            isPaused.current = false;
          }}
        >
          {/* Left arrow */}
          <button
            onClick={() => slide(-1)}
            className="absolute -left-5 z-10 bg-white border border-gray-200 rounded-full w-9 h-9 flex items-center justify-center shadow-md hover:shadow-lg hover:border-gray-300 transition-all duration-150"
          >
            <FiChevronLeft size={18} className="text-gray-600" />
          </button>

          {/* Track */}
          <div className="overflow-hidden w-full rounded-xl py-2">
            <div
              className="flex gap-5"
              style={{
                transform: `translateX(-${offset}px)`,
                transition: "transform 0.45s cubic-bezier(0.4,0,0.2,1)",
                willChange: "transform",
              }}
            >
              {visibleCourses.map((course, i) => (
                <CourseCard
                  key={`${course.id}-${i}`}
                  course={course}
                  onClick={() => setActivePopup(course)}
                />
              ))}
            </div>
          </div>

          {/* Right arrow */}
          <button
            onClick={() => slide(1)}
            className="absolute -right-5 z-10 bg-white border border-gray-200 rounded-full w-9 h-9 flex items-center justify-center shadow-md hover:shadow-lg hover:border-gray-300 transition-all duration-150"
          >
            <FiChevronRight size={18} className="text-gray-600" />
          </button>
        </div>
      </div>

      {/* ── Popup ── */}
      {activePopup && (
        <CoursePopup
          course={activePopup}
          onClose={() => setActivePopup(null)}
        />
      )}
    </section>
  );
}

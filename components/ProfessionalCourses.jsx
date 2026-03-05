// import { useState } from "react";

// const courses = [
//   {
//     id: 1,
//     title: "AI Toolkit For Professionals",
//     price: "₹1,800",
//     rating: 5.0,
//     reviews: 61,
//     enrolled: 2216,
//     description:
//       "For professionals in Marketing, HR, Finance, Project Management, Software Engineering, and similar...",
//     badge: null,
//     thumbnail:
//       "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=400&q=80",
//     titleColor: "#1a73e8",
//     highlight: true,
//   },
//   {
//     id: 2,
//     title: "Mastering Communication & Stakeholder Management",
//     price: "₹600",
//     rating: 4.9,
//     reviews: 18,
//     enrolled: 710,
//     description:
//       "Master the art of influence and advance your career with our course in Advanced Communication and...",
//     badge: null,
//     thumbnail:
//       "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&q=80",
//     titleColor: "#222",
//     highlight: false,
//   },
//   {
//     id: 3,
//     title: "Mastering Time Management & Deep Work",
//     price: "₹900",
//     rating: 5.0,
//     reviews: 14,
//     enrolled: 378,
//     description:
//       "This course is designed for professionals and individuals looking to master time management and...",
//     badge: null,
//     thumbnail:
//       "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80",
//     titleColor: "#1a73e8",
//     highlight: true,
//   },
//   {
//     id: 4,
//     title: "Personal Branding (LinkedIn & Beyond) for All...",
//     price: "₹900",
//     rating: null,
//     reviews: null,
//     enrolled: 42,
//     description:
//       "This practical course helps you build your online presence with clarity and confidence. Whether you're a...",
//     badge: "Brand New",
//     thumbnail:
//       "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&q=80",
//     titleColor: "#222",
//     highlight: false,
//   },
// ];

// const StarIcon = () => (
//   <svg
//     width="14"
//     height="14"
//     viewBox="0 0 24 24"
//     fill="#f5a623"
//     xmlns="http://www.w3.org/2000/svg"
//   >
//     <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
//   </svg>
// );

// const PlayIcon = () => (
//   <svg
//     width="16"
//     height="16"
//     viewBox="0 0 24 24"
//     fill="#1a73e8"
//     xmlns="http://www.w3.org/2000/svg"
//   >
//     <path d="M8 5v14l11-7z" />
//   </svg>
// );

// const PeopleIcon = () => (
//   <svg
//     width="15"
//     height="15"
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="#555"
//     strokeWidth="2"
//     xmlns="http://www.w3.org/2000/svg"
//   >
//     <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
//     <circle cx="9" cy="7" r="4" />
//     <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
//     <path d="M16 3.13a4 4 0 0 1 0 7.75" />
//   </svg>
// );

// const CourseCard = ({ course }) => {
//   const [hovered, setHovered] = useState(false);

//   return (
//     <div
//       onMouseEnter={() => setHovered(true)}
//       onMouseLeave={() => setHovered(false)}
//       style={{
//         background: "#fff",
//         borderRadius: "12px",
//         overflow: "hidden",
//         border: hovered ? "1.5px solid #1a73e8" : "1.5px solid #e8e8e8",
//         boxShadow: hovered
//           ? "0 8px 32px rgba(26,115,232,0.13)"
//           : "0 2px 10px rgba(0,0,0,0.06)",
//         transition: "all 0.22s ease",
//         transform: hovered ? "translateY(-4px)" : "translateY(0)",
//         cursor: "pointer",
//         display: "flex",
//         flexDirection: "column",
//       }}
//     >
//       {/* Thumbnail */}
//       <div
//         style={{ position: "relative", width: "100%", paddingTop: "56.25%" }}
//       >
//         <img
//           src={course.thumbnail}
//           alt={course.title}
//           style={{
//             position: "absolute",
//             inset: 0,
//             width: "100%",
//             height: "100%",
//             objectFit: "cover",
//           }}
//         />
//         {/* Crown badge top-left */}
//         <div
//           style={{
//             position: "absolute",
//             top: "10px",
//             left: "10px",
//             background: "white",
//             borderRadius: "15px",
//             padding: "3px 5px",
//             boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
//             display: "flex",
//             alignItems: "center",
//             gap: "4px",
//           }}
//         >
//           <span style={{ fontSize: "15px", marginBottom: "2px" }}>👑</span>
//         </div>
//         {/* Play button bottom-left */}
//         <div
//           style={{
//             position: "absolute",
//             bottom: "-15px",
//             left: "10px",
//             background: "#ffffff",
//             boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
//             borderRadius: "50%",
//             width: "30px",
//             height: "30px",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//           }}
//         >
//           <PlayIcon />
//         </div>
//         {/* Price badge bottom-right */}
//         <div
//           style={{
//             position: "absolute",
//             bottom: "-12px",
//             right: "10px",
//             background: "#ffffffff",
//             color: "#161616",
//             borderRadius: "12px",
//             boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
//             padding: "3px 10px",
//             fontSize: "13px",
//             fontWeight: 600,
//             letterSpacing: "0.3px",
//           }}
//         >
//           {course.price}
//         </div>
//       </div>

//       {/* Card Body */}
//       <div
//         style={{
//           marginTop: "20px",
//           padding: "14px 16px 16px",
//           display: "flex",
//           flexDirection: "column",
//           flex: 1,
//         }}
//       >
//         {/* Title */}
//         <h3
//           style={{
//             margin: "0 0 10px",
//             fontSize: "15px",
//             fontWeight: 700,
//             lineHeight: "1.4",
//             color: course.titleColor,
//             fontFamily: "'Segoe UI', sans-serif",
//             minHeight: "42px",
//           }}
//         >
//           {course.title}
//         </h3>

//         {/* Rating & Enrolled Row */}
//         <div
//           style={{
//             display: "flex",
//             alignItems: "center",
//             gap: "12px",
//             marginBottom: "10px",
//             // flexWrap: "wrap",
//             justifyContent: "space-between",
//           }}
//         >
//           {course.badge ? (
//             <span
//               style={{
//                 background: "#e8f5e9",
//                 color: "#2e7d32",
//                 fontSize: "11.5px",
//                 fontWeight: 600,
//                 padding: "3px 10px",
//                 borderRadius: "20px",
//                 border: "1px solid #a5d6a7",
//               }}
//             >
//               {course.badge}
//             </span>
//           ) : (
//             <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
//               <StarIcon />
//               <span
//                 style={{
//                   fontSize: "12.5px",
//                   fontWeight: 700,
//                   color: "#333",
//                   fontFamily: "'Segoe UI', sans-serif",
//                 }}
//               >
//                 {course.rating}
//               </span>
//               <span style={{ fontSize: "11.5px", color: "#888" }}>
//                 ({course.reviews})
//               </span>
//             </div>
//           )}

//           <div style={{ display: "flex", alignItems: "center", gap: "5px", background: "#f0f0f0", padding: "2px 8px", borderRadius: "5px" }}>
//             <PeopleIcon />
//             <span
//               style={{
//                 fontSize: "12px",
//                 color: "#1a73e8",
//                 fontWeight: 600,
//                 fontFamily: "'Segoe UI', sans-serif",
//               }}
//             >
//               {course.enrolled.toLocaleString()} Enrolled
//             </span>
//           </div>
//         </div>

//         {/* Description */}
//         <p
//           style={{
//             margin: 0,
//             fontSize: "12.5px",
//             color: "#555",
//             lineHeight: "1.6",
//             fontFamily: "'Segoe UI', sans-serif",
//           }}
//         >
//           {course.description}
//         </p>
//       </div>
//     </div>
//   );
// };

// export default function ProfessionalCourses() {
//   return (
//     <section
//       style={{
//         padding: "48px 24px 60px",
//         maxWidth: "1080px",
//         margin: "0 auto",
//         fontFamily: "'Segoe UI', sans-serif",
//       }}
//     >
//       {/* Section Heading */}
//       <div style={{ textAlign: "center", marginBottom: "36px" }}>
//         <h2
//           style={{
//             fontSize: "clamp(22px, 4vw, 32px)",
//             fontWeight: 800,
//             color: "#111",
//             margin: 0,
//             lineHeight: 1.3,
//             fontFamily: "'Segoe UI', Georgia, sans-serif",
//             display: "inline-block",
//             position: "relative",
//           }}
//         >
//           Our Professional Upskilling{" "}
//           <span
//             style={{
//               position: "relative",
//               display: "inline-block",
//             }}
//           >
//             Courses
//             <span
//               style={{
//                 position: "absolute",
//                 bottom: "-6px",
//                 left: 0,
//                 width: "100%",
//                 height: "4px",
//                 background: "#f5c518",
//                 borderRadius: "2px",
//               }}
//             />
//           </span>
//         </h2>
//       </div>

//       {/* Cards Grid */}
//       <div
//         style={{
//           display: "grid",
//           gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
//           gap: "20px",
//         }}
//       >
//         {courses.map((course) => (
//           <CourseCard key={course.id} course={course} />
//         ))}
//       </div>
//     </section>
//   );
// }

// ======== Above with inline css only ============

import { useState } from "react";
import { FaStar, FaPlay, FaUsers, FaCrown } from "react-icons/fa";

// ─── DATA ──────────────────────────────────────────────────────────────────────
const courses = [
  {
    id: 1,
    title: "AI Toolkit For Professionals",
    price: "₹1,800",
    rating: 5.0,
    reviews: 61,
    enrolled: 2216,
    description:
      "For professionals in Marketing, HR, Finance, Project Management, Software Engineering, and similar...",
    badge: null,
    thumbnail:
      "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=400&q=80",
    titleColor: "#1a73e8",
  },
  {
    id: 2,
    title: "Mastering Communication & Stakeholder Management",
    price: "₹600",
    rating: 4.9,
    reviews: 18,
    enrolled: 710,
    description:
      "Master the art of influence and advance your career with our course in Advanced Communication and...",
    badge: null,
    thumbnail:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&q=80",
    titleColor: "#222222",
  },
  {
    id: 3,
    title: "Mastering Time Management & Deep Work",
    price: "₹900",
    rating: 5.0,
    reviews: 14,
    enrolled: 378,
    description:
      "This course is designed for professionals and individuals looking to master time management and...",
    badge: null,
    thumbnail:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80",
    titleColor: "#1a73e8",
  },
  {
    id: 4,
    title: "Personal Branding (LinkedIn & Beyond) for All...",
    price: "₹900",
    rating: null,
    reviews: null,
    enrolled: 42,
    description:
      "This practical course helps you build your online presence with clarity and confidence. Whether you're a...",
    badge: "Brand New",
    thumbnail:
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&q=80",
    titleColor: "#222222",
  },
];

// ─── COURSE CARD ───────────────────────────────────────────────────────────────
const CourseCard = ({ course }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        border: hovered ? "1.5px solid #1a73e8" : "1.5px solid #e8e8e8",
        boxShadow: hovered
          ? "0 8px 32px rgba(26,115,232,0.13)"
          : "0 2px 10px rgba(0,0,0,0.06)",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        transition: "all 0.22s ease",
      }}
      className="bg-white rounded-xl overflow-hidden cursor-pointer flex flex-col"
    >
      {/* ── Thumbnail ── */}
      <div className="relative w-full" style={{ paddingTop: "56.25%" }}>
        <img
          src={course.thumbnail}
          alt={course.title}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Crown — top left */}
        <div className="absolute top-2.5 left-2.5 bg-white rounded-full px-1.5 py-1 shadow-md flex items-center">
          <FaCrown className="text-yellow-400" size={13} />
        </div>

        {/* Play button — overlaps card body bottom-left */}
        <div className="absolute -bottom-3.5 left-2.5 bg-white shadow-md rounded-full w-8 h-8 flex items-center justify-center z-10">
          <FaPlay size={11} color="#1a73e8" />
        </div>

        {/* Price — overlaps card body bottom-right */}
        <div className="absolute -bottom-3 right-2.5 bg-white shadow-md rounded-xl px-2.5 py-0.5 z-10">
          <span
            className="text-[13px] font-semibold tracking-wide"
            style={{ color: "#161616" }}
          >
            {course.price}
          </span>
        </div>
      </div>

      {/* ── Card Body ── */}
      <div className="mt-5 px-4 pb-4 pt-3.5 flex flex-col flex-1">
        {/* Title */}
        <h3
          className="text-[15px] font-bold leading-snug mb-2.5 min-h-[42px]"
          style={{
            fontFamily: "'Segoe UI', sans-serif",
            color: course.titleColor,
          }}
        >
          {course.title}
        </h3>

        {/* Rating + Enrolled */}
        <div className="flex items-center justify-between mb-2.5">
          {course.badge ? (
            <span className="text-[11.5px] font-semibold text-green-700 bg-green-50 border border-green-300 px-2.5 py-0.5 rounded-full">
              {course.badge}
            </span>
          ) : (
            <div className="flex items-center gap-1">
              <FaStar size={13} color="#f5a623" />
              <span
                className="text-[12.5px] font-bold text-gray-800"
                style={{ fontFamily: "'Segoe UI', sans-serif" }}
              >
                {course.rating}
              </span>
              <span className="text-[11.5px] text-gray-400">
                ({course.reviews})
              </span>
            </div>
          )}

          <div className="flex items-center gap-1.5 bg-gray-100 px-2 py-0.5 rounded-md">
            <FaUsers size={13} color="#555555" />
            <span
              className="text-[12px] font-semibold"
              style={{ color: "#1a73e8", fontFamily: "'Segoe UI', sans-serif" }}
            >
              {course.enrolled.toLocaleString()} Enrolled
            </span>
          </div>
        </div>

        {/* Description */}
        <p
          className="text-[12.5px] text-gray-500 leading-relaxed m-0"
          style={{ fontFamily: "'Segoe UI', sans-serif" }}
        >
          {course.description}
        </p>
      </div>
    </div>
  );
};

// ─── MAIN EXPORT ───────────────────────────────────────────────────────────────
export default function ProfessionalCourses() {
  return (
    <section
      className="w-full py-12 px-6"
      style={{ fontFamily: "'Segoe UI', sans-serif" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-9">
          <h2
            className="inline-block font-extrabold text-gray-900 leading-snug"
            style={{
              fontSize: "clamp(22px, 4vw, 32px)",
              fontFamily: "'Segoe UI', Georgia, sans-serif",
            }}
          >
            Our Professional Upskilling{" "}
            <span className="relative inline-block">
              Courses
              <span className="absolute -bottom-1.5 left-0 w-full h-1 bg-yellow-400 rounded-sm" />
            </span>
          </h2>
        </div>

        {/* Cards Grid */}
        <div
          className="grid gap-5"
          style={{
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          }}
        >
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
}

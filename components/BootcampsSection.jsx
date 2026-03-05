// import { FaClock, FaProjectDiagram } from "react-icons/fa";
// import { MdLiveTv } from "react-icons/md";

// export default function BootcampsSection() {
//   const bootcamps = [
//     {
//       image: "/bootcamp1.jpg", // replace with your image path
//       badge: "Get Job Ready Bootcamp",
//       title:
//         "Data Analytics Bootcamp 5.0: Job Placement Support + AI Automation & Data Engineering...",
//       duration: "2214+ Enrolled",
//       projects: "18 Projects",
//       internship: "2 Virtual Internships",
//     },
//     {
//       image: "/bootcamp2.jpg",
//       badge: "Get Job Ready Bootcamp",
//       title:
//         "Gen AI & Data Science Bootcamp 3.0: With Practical Job Placement Support & Virtual...",
//       duration: "4327+ Enrolled",
//       projects: "12 Projects",
//       internship: "2 Virtual Internships",
//     },
//     {
//       image: "/bootcamp3.jpg",
//       badge: "With Job Assistance Features",
//       title:
//         "Data Engineering Bootcamp 1.0: Job Assistance, Live Problem Solving & Virtual Internship",
//       duration: "1250+ Enrolled",
//       projects: "5 Projects",
//       internship: "Virtual Internship",
//     },
//   ];

//   return (
//     <section className="bg-white py-10 px-6">
//       <div className="max-w-6xl mx-auto text-center">
//         {/* Small Script Text */}
//         <p className="text-gray-500 italic text-lg">Explore</p>

//         {/* Main Heading */}
//         <h2 className="text-3xl md:text-4xl font-bold text-gray-900 relative inline-block">
//           Our Bootcamps
//           <span className="block h-1 bg-yellow-400 mt-2 w-16 mx-auto"></span>
//         </h2>

//         {/* Cards */}
//         <div className="grid md:grid-cols-3 gap-8 mt-14">
//           {bootcamps.map((camp, index) => (
//             <div
//               key={index}
//               className="bg-white rounded-xl border-4 border-purple-600 shadow-lg overflow-hidden hover:shadow-xl transition duration-300"
//             >
//               {/* Image */}
//               <div className="relative">
//                 <img
//                   src={camp.image}
//                   alt="bootcamp"
//                   className="w-full h-48 object-cover"
//                 />
//                 <div className="absolute bottom-0 left-0 right-0 bg-orange-500 text-white text-sm font-semibold py-2">
//                   {camp.badge}
//                 </div>
//               </div>

//               {/* Content */}
//               <div className="p-5 text-left">
//                 <h3 className="font-semibold text-gray-900 text-md leading-snug">
//                   {camp.title}
//                 </h3>

//                 <p className="text-sm text-gray-500 mt-2">
//                   Designed for{" "}
//                   <span className="font-medium">Career Growth</span>
//                 </p>

//                 {/* Divider */}
//                 <div className="border-t my-4"></div>

//                 {/* Footer Info */}
//                 <div className="flex flex-wrap items-center justify-between text-xs text-gray-600 gap-3">
//                   <div className="flex items-center gap-1">
//                     <FaClock className="text-purple-600" />
//                     {camp.duration}
//                   </div>

//                   <div className="flex items-center gap-1">
//                     <FaProjectDiagram className="text-purple-600" />
//                     {camp.projects}
//                   </div>

//                   <div className="flex items-center gap-1">
//                     <MdLiveTv className="text-purple-600" />
//                     {camp.internship}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// ================================================

// export default function BootcampsSection() {
//   const bootcamps = [
//     {
//       title: "Data Analytics Bootcamp 5.0",
//       subtitle: "Job Placement Support + AI Automation & Data Engineering...",
//       image:
//         "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop",
//       badge: "New",
//       rating: 4.9,
//       reviews: 2456,
//       enrolled: "22167 Enrolled",
//       projects: "18 Projects",
//       mentorship: "20+ Mentorship",
//       features: ["Job Assistance", "Lifetime vouch validity"],
//       price: "$299",
//       originalPrice: "$599",
//     },
//     {
//       title: "Gen AI & Data Science Bootcamp 3.0",
//       subtitle: "With Practical Job Placement Support & Virtual...",
//       image:
//         "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=400&h=250&fit=crop",
//       badge: "New",
//       rating: 4.9,
//       reviews: 2456,
//       enrolled: "4322 Enrolled",
//       projects: "12+ Projects",
//       mentorship: "2 Virtual Mentorship",
//       features: ["Job Assistance", "Lifetime vouch validity"],
//       price: "$349",
//       originalPrice: "$699",
//     },
//     {
//       title: "Data Engineering Bootcamp 1.0",
//       subtitle: "Job Assistance, Live Problem Solving & Virtual Internship",
//       image:
//         "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=250&fit=crop",
//       badge: "New",
//       rating: 4.9,
//       reviews: 1844,
//       enrolled: "1270 Enrolled",
//       projects: "9+ Projects",
//       mentorship: "Virtual Internship",
//       features: ["Portfolio Website", "Lifetime vouch validity"],
//       price: "$249",
//       originalPrice: "$499",
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-6xl mx-auto">
//         {/* Header */}
//         <div className="text-center mb-12">
//           <div className="flex items-center justify-center mb-4">
//             <span className="text-2xl font-light italic text-gray-800">
//               Explore
//             </span>
//           </div>
//           <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
//             Our Bootcamps
//           </h1>
//           <div className="w-24 h-1 bg-yellow-400 mx-auto rounded-full"></div>
//         </div>

//         {/* Cards Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {bootcamps.map((bootcamp, index) => (
//             <div
//               key={index}
//               className="bg-white rounded-2xl shadow-xl overflow-hidden border-6 border-purple-600 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
//             >
//               {/* Image Section */}
//               <div className="relative">
//                 <img
//                   src={bootcamp.image}
//                   alt={bootcamp.title}
//                   className="w-full h-56 object-cover p-1 rounded-tl-2xl rounded-tr-2xl"
//                 />
//                 <div className="absolute top-3 left-3 bg-yellow-400 text-purple-900 text-xs font-bold px-2 py-1 rounded">
//                   {bootcamp.badge}
//                 </div>
//               </div>

//               {/* CTA Button */}
//               <div className="bg-gradient-to-r from-orange-500 to-yellow-500 p-2 mx-1 rounded-bl-2xl rounded-br-2xl">
//                 <button className="w-full  text-white font-semibold    transition-colors">
//                   {index === 0
//                     ? "Get Job Ready Bootcamp"
//                     : index === 1
//                       ? "Get Job Ready Bootcamp"
//                       : "With Job Assistance Features"}
//                 </button>
//               </div>

//               {/* Content */}
//               <div className="p-5">
//                 <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1">
//                   {bootcamp.title}
//                 </h3>
//                 <p className="text-gray-600 text-sm mb-4 line-clamp-2">
//                   {bootcamp.subtitle}
//                 </p>

//                 {/* Rating and Enrolled */}
//                 <div className="flex items-center justify-between mb-4 text-sm">
//                   <div className="flex items-center space-x-1">
//                     <svg
//                       className="w-4 h-4 text-yellow-500"
//                       fill="currentColor"
//                       viewBox="0 0 20 20"
//                     >
//                       <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                     </svg>
//                     <span className="font-semibold text-gray-900">
//                       {bootcamp.rating}
//                     </span>
//                     <span className="text-gray-500">({bootcamp.reviews})</span>
//                   </div>
//                   <span className="text-green-600 font-semibold">
//                     {bootcamp.enrolled}
//                   </span>
//                 </div>

//                 {/* Projects and Mentorship */}
//                 <div className="flex items-center justify-between mb-4 text-sm">
//                   <div className="flex items-center space-x-1 text-gray-600">
//                     <svg
//                       className="w-4 h-4"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth={2}
//                         d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
//                       />
//                     </svg>
//                     <span>{bootcamp.projects}</span>
//                   </div>
//                   <div className="flex items-center space-x-1 text-gray-600">
//                     <svg
//                       className="w-4 h-4"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth={2}
//                         d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
//                       />
//                     </svg>
//                     <span>{bootcamp.mentorship}</span>
//                   </div>
//                 </div>

//                 {/* Features */}
//                 <div className="flex flex-wrap gap-2">
//                   {bootcamp.features.map((feature, idx) => (
//                     <span
//                       key={idx}
//                       className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full flex items-center"
//                     >
//                       <svg
//                         className="w-3 h-3 mr-1"
//                         fill="currentColor"
//                         viewBox="0 0 20 20"
//                       >
//                         <path
//                           fillRule="evenodd"
//                           d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
//                           clipRule="evenodd"
//                         />
//                       </svg>
//                       {feature}
//                     </span>
//                   ))}
//                 </div>

//                 {/* Price */}
//                 <div className="mt-4 pt-4 border-t border-gray-200">
//                   <div className="flex items-center justify-between">
//                     <div>
//                       <span className="text-2xl font-bold text-gray-900">
//                         {bootcamp.price}
//                       </span>
//                       <span className="text-sm text-gray-500 line-through ml-2">
//                         {bootcamp.originalPrice}
//                       </span>
//                     </div>
//                     <button className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors">
//                       Enroll Now
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// ==================================================

import { IoPeopleOutline } from "react-icons/io5";
import { IoIosStar } from "react-icons/io";

export default function BootcampsSection() {
  const bootcamps = [
    {
      title:
        "Gen AI & Data Science Program: With Practical Job Placement Support & Virtual Internship ",
      subtitle: "Job Placement Support + AI Automation & Data Engineering...",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop",
      badge: "Highly Rated",
      rating: 4.9,
      reviews: 2456,
      enrolled: "22167 Enrolled",
      projects: "10 Projects",
      mentorship: "1 Virtual Internship ",
      features: ["Job Assistance", "Lifetime version validity"],
      price: "$299",
      originalPrice: "$599",
    },
    {
      title:
        "Cybersecurity Beginner to Expert Program: With Practical Job Placement Support & Virtual Internship ",
      subtitle: "With Practical Job Placement Support & Virtual Internship ...",
      image:
        "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=400&h=250&fit=crop",
      badge: "In Demand",
      rating: 4.9,
      reviews: 2456,
      enrolled: "4322 Enrolled",
      projects: "8+ Projects",
      mentorship: "1 Virtual Internship ",
      features: ["Job Assistance", "Lifetime version validity"],
      price: "$349",
      originalPrice: "$699",
    },
    {
      title:
        "Full Stack development Program: With Practical Job Placement Support & Virtual Internship",
      subtitle: "Job Assistance, Live Problem Solving & Virtual Internship",
      image:
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=250&fit=crop",
      badge: "New Launch",
      rating: 4.9,
      reviews: 1844,
      enrolled: "1270 Enrolled",
      projects: "30+ Projects",
      mentorship: "1 Virtual Internship",
      features: ["Job Assistance", "Lifetime version validity"],
      price: "$249",
      originalPrice: "$499",
    },
  ];

  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <p
              className="text-gray-400 text-sm"
              style={{
                fontFamily: "'Brush Script MT', cursive",
                fontSize: "2.0rem",
              }}
            >
              Explore
            </p>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Our Bootcamps
          </h1>

          <div className="w-24 h-1 bg-yellow-400 mx-auto rounded-full"></div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {bootcamps.map((bootcamp, index) => (
            /* 🔥 GRADIENT BORDER WRAPPER */
            <div
              key={index}
              className="p-[6px] rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-blue-700 bg-[length:200%_200%] animate-gradient"
            >
              {/* Original Card (unchanged except border removed) */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                {/* Image Section */}
                <div className="relative">
                  <img
                    src={bootcamp.image}
                    alt={bootcamp.title}
                    className="w-full h-56 object-cover p-1 rounded-tl-2xl rounded-tr-2xl"
                  />
                  <div className="absolute top-3 left-3 bg-yellow-400 text-purple-900 text-xs font-bold px-2 py-1 rounded">
                    {bootcamp.badge}
                  </div>
                </div>

                {/* CTA Button */}
                <div className="bg-gradient-to-r from-orange-500 to-yellow-500 p-2 mx-1 rounded-bl-2xl rounded-br-2xl">
                  <button className="w-full text-white font-semibold">
                    {index === 0
                      ? "Get Job Ready Bootcamp"
                      : index === 1
                        ? "Get Job Ready Bootcamp"
                        : "With Job Assistance Features"}
                  </button>
                </div>
                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1">
                    {bootcamp.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {bootcamp.subtitle}
                  </p>
                  {/* Rating and Enrolled */}
                  <div className="flex items-center justify-between mb-4 text-sm">
                    <div className="flex items-center space-x-1">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <IoIosStar key={i} className="text-yellow-500" />
                        ))}
                      </div>
                      <span className="font-semibold text-gray-900">
                        {bootcamp.rating}
                      </span>
                      <span className="text-gray-500">
                        ({bootcamp.reviews})
                      </span>
                    </div>
                    <div className="flex items-center bg-gray-100 rounded-sm px-2 py-1 space-x-1 text-gray-500">
                      <IoPeopleOutline />
                      <span className="text-gray-600 font-semibold">
                        {bootcamp.enrolled}
                      </span>
                    </div>
                  </div>
                  {/* Projects and Mentorship */}
                  <div className="flex items-center justify-between mb-4 text-sm">
                    <div className="flex items-center space-x-1 text-gray-600">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                      <span>{bootcamp.projects}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-gray-600">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                        />
                      </svg>
                      <span>{bootcamp.mentorship}</span>
                    </div>
                  </div>
                  {/* Features */}
                  <div className="flex flex-wrap gap-2">
                    {bootcamp.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full flex items-center"
                      >
                        <svg
                          className="w-3 h-3 mr-1"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Price */}
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-2xl font-bold text-gray-900">
                          {bootcamp.price}
                        </span>
                        <span className="text-sm text-gray-500 line-through ml-2">
                          {bootcamp.originalPrice}
                        </span>
                      </div>
                      <button className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors">
                        Enroll Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 🔥 Gradient Animation */}
      <style jsx>{`
        @keyframes gradientMove {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        .animate-gradient {
          animation: gradientMove 6s ease infinite;
        }
      `}</style>
    </div>
  );
}

// import { useNavigate } from "react-router-dom";
// import { motion } from "framer-motion";

// export default function HeroSection() {
//   const navigate = useNavigate();

//   return (
//     <section className="bg-white w-full min-h-screen flex items-center">
//       <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 grid lg:grid-cols-2 gap-12 items-center">
//         {/* LEFT CONTENT */}
//         <motion.div
//           initial={{ opacity: 0, x: -40 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.6 }}
//           className="space-y-6"
//         >
//           <p className="text-blue-600 font-semibold uppercase tracking-wide text-sm">
//             Build Real Skills
//           </p>

//           <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
//             Skills that actually get you internships — not just certificates.
//           </h1>

//           <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
//             No more boring theory. No more courses you forget in 30 days. We
//             help you build real-world AI projects, strengthen your portfolio,
//             and gain the confidence to crack internships and tech roles.
//           </p>

//           <div className="flex flex-col sm:flex-row gap-4 pt-4">
//             <button
//               onClick={() => navigate("/signin")}
//               className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition-all duration-300 hover:scale-105"
//             >
//               Sign In
//             </button>

//             <button
//               onClick={() => navigate("/signin")}
//               className="border border-blue-600 text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-lg font-semibold transition-all duration-300"
//             >
//               Get Started
//             </button>
//           </div>
//         </motion.div>

//         {/* RIGHT SIDE CARD / IMAGE PLACEHOLDER */}
//         <motion.div
//           initial={{ opacity: 0, x: 40 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.6 }}
//           className="relative"
//         >
//           <img
//             src="/landing_hero.jpeg"
//             alt="Landing Hero Image"
//             className="w-full h-full object-cover rounded-lg"
//           />

//           {/* Decorative Blur */}
//           <div className="absolute -top-6 -right-6 w-32 h-32 bg-blue-200 rounded-full blur-3xl opacity-40"></div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

// ====================================

import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="bg-white w-full min-h-screen">
      {/* ================= NAVBAR ================= */}
      <header className="w-full border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-2 flex items-center justify-between">
          {/* Logo */}
          <div
            onClick={() => navigate("/")}
            className="cursor-pointer flex items-center gap-2"
          >
            <img
              src="/iotai-removebg-preview.png"
              alt="IoTAI Logo"
              className="w-38"
            />
          </div>

          {/* Right Side */}
          <div className="hidden sm:flex items-center gap-6">
            {/* Phone */}
            <div className="flex items-center gap-2 text-gray-700 font-medium">
              <Phone size={18} className="text-blue-600" />
              <span>+91 98765 43210</span>
            </div>

            {/* CTA */}
            <button
              onClick={() => navigate("/signin")}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-semibold shadow-md transition-all duration-300 hover:scale-105"
            >
              Sign In
            </button>
          </div>

          {/* Mobile CTA */}
          <div className="sm:hidden">
            <button
              onClick={() => navigate("/signin")}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium"
            >
              Sign In
            </button>
          </div>
        </div>
      </header>

      {/* ================= HERO SECTION ================= */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <p className="text-blue-600 font-semibold uppercase tracking-wide text-sm">
            Build Real Skills
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Skills that actually get you internships — not just certificates.
          </h1>

          <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
            No more boring theory. No more courses you forget in 30 days. We
            help you build real-world AI projects, strengthen your portfolio,
            and gain the confidence to crack internships and tech roles.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => navigate("/signin")}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition-all duration-300 hover:scale-105"
            >
              Sign In
            </button>

            <button
              onClick={() => navigate("/signin")}
              className="border border-blue-600 text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-lg font-semibold transition-all duration-300"
            >
              Get Started
            </button>
          </div>

          <p className="text-gray-500 text-sm -pt-2">
            REDUCE Friction and FUDs(Fear, Uncertainty, Doubt)
          </p>
        </motion.div>

        {/* RIGHT SIDE IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <img
            src="/landing_hero2.jpeg"
            alt="Landing Hero"
            className="w-full h-[350px] sm:h-[400px] md:h-[450px] object-cover rounded-xl shadow-xl"
          />

          {/* Decorative Blur */}
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-blue-200 rounded-full blur-3xl opacity-40"></div>
        </motion.div>
      </div>
    </section>
  );
}

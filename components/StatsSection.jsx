// import { useEffect, useState } from "react";
// import CountUp from "react-countup";

// /* ================= CIRCULAR PROGRESS ================= */

// function CircularProgress({ percentage }) {
//   const [progress, setProgress] = useState(0);

//   useEffect(() => {
//     let start = 0;
//     const duration = 3000;
//     const increment = percentage / (duration / 16);

//     const timer = setInterval(() => {
//       start += increment;
//       if (start >= percentage) {
//         start = percentage;
//         clearInterval(timer);
//       }
//       setProgress(Math.floor(start));
//     }, 16);

//     return () => clearInterval(timer);
//   }, [percentage]);

//   const radius = 38;
//   const stroke = 10;
//   const normalizedRadius = radius - stroke * 0.5;
//   const circumference = normalizedRadius * 2 * Math.PI;
//   const strokeDashoffset = circumference - (progress / 100) * circumference;

//   return (
//     <div className="flex items-center gap-4">
//       <div className="relative w-[90px] h-[90px]">
//         <svg height={radius * 2} width={radius * 2}>
//           {/* background circle */}
//           <circle
//             stroke="#D1FAE5"
//             fill="transparent"
//             strokeWidth={stroke}
//             r={normalizedRadius}
//             cx={radius}
//             cy={radius}
//           />
//           {/* animated circle */}
//           <circle
//             stroke="#27b95d"
//             fill="transparent"
//             strokeWidth={stroke}
//             strokeLinecap="square"
//             strokeDasharray={`${circumference} ${circumference}`}
//             style={{ strokeDashoffset }}
//             r={normalizedRadius}
//             cx={radius}
//             cy={radius}
//             className="transition-all duration-75 ease-out mt-3"
//           />
//         </svg>
//         <div className="absolute inset-0 flex items-center justify-center text-md font-semibold text-gray-800">
//           {progress}%
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ================= TYPEWRITER ================= */

// function Typewriter({ text }) {
//   const [displayed, setDisplayed] = useState("");

//   useEffect(() => {
//     let index = 0;
//     const speed = 3000 / text.length;

//     const interval = setInterval(() => {
//       setDisplayed(text.slice(0, index + 1));
//       index++;
//       if (index === text.length) clearInterval(interval);
//     }, speed);

//     return () => clearInterval(interval);
//   }, [text]);

//   return <p className="text-gray-600 text-sm leading-relaxed">{displayed}</p>;
// }

// /* ================= MAIN SECTION ================= */

// export default function StatsSection() {
//   const stats = [
//     { value: 4311729, label: "Learners" },
//     { value: 194, label: "Mentors" },
//     { value: 57059315, label: "Lines of Code Submission" },
//     { value: 1673, label: "Videos" },
//   ];

//   const percentages = [
//     {
//       percent: 72,
//       text: "of Learners complete their courses within 3 months",
//     },
//     {
//       percent: 78,
//       text: "of Learners could recollect the concepts faster",
//     },
//     {
//       percent: 84,
//       text: "of Learners have better understanding over complex topics",
//     },
//   ];

//   return (
//     <section className="bg-white py-15 px-6">
//       <div className="max-w-5xl mx-auto text-center space-y-4">
//         {/* Heading */}
//         <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
//           We are proud of...
//         </h2>

//         {/* Top Stats */}
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
//           {stats.map((item, index) => (
//             <div key={index} className="bg-gray-100 rounded-sm py-4 px-4">
//               <div className="text-2xl md:text-3xl font-bold text-[#27b95d]">
//                 <CountUp start={0} end={item.value} duration={3} separator="" />
//               </div>
//               <p className="text-gray-700 text-sm mt-2">{item.label}</p>
//             </div>
//           ))}
//         </div>

//         {/* Bottom Percentage Cards */}
//         <div className="grid md:grid-cols-3 gap-4">
//           {percentages.map((item, index) => (
//             <div
//               key={index}
//               className="bg-gray-100 rounded-sm py-2 px-6 flex items-center gap-4 text-left"
//             >
//               <CircularProgress percentage={item.percent} />
//               <Typewriter text={item.text} />
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// ==============================================

import { useEffect, useState, useRef } from "react";
import CountUp from "react-countup";

/* ================= CIRCULAR PROGRESS ================= */

function CircularProgress({ percentage, startAnimation }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!startAnimation) return;

    let start = 0;
    const duration = 2500;
    const increment = percentage / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= percentage) {
        start = percentage;
        clearInterval(timer);
      }
      setProgress(Math.floor(start));
    }, 16);

    return () => clearInterval(timer);
  }, [percentage, startAnimation]);

  const radius = 38;
  const stroke = 10;
  const normalizedRadius = radius - stroke * 0.5;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative w-[90px] h-[90px] flex items-center justify-center">
      <svg height={radius * 2} width={radius * 2} className="absolute">
        {/* background */}
        <circle
          stroke="#D1FAE5"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />

        {/* animated */}
        <circle
          stroke="#27b95d"
          fill="transparent"
          strokeWidth={stroke}
          strokeLinecap="square"
          strokeDasharray={`${circumference} ${circumference}`}
          style={{ strokeDashoffset }}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          className="transition-all duration-75 ease-out"
        />
      </svg>

      {/* PERFECT CENTER */}
      <span className="text-md font-semibold text-gray-800">{progress}%</span>
    </div>
  );
}

/* ================= TYPEWRITER ================= */

function Typewriter({ text, startAnimation }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    if (!startAnimation) return;

    let index = 0;
    const speed = 3000 / text.length;

    const interval = setInterval(() => {
      setDisplayed(text.slice(0, index + 1));
      index++;
      if (index === text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [text, startAnimation]);

  return <p className="text-gray-600 text-sm leading-relaxed">{displayed}</p>;
}

/* ================= MAIN SECTION ================= */

export default function StatsSection() {
  const sectionRef = useRef(null);
  const [startAnimation, setStartAnimation] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartAnimation(true);
          observer.disconnect(); // run only once
        }
      },
      { threshold: 0.4 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // const stats = [
  //   { value: 100, label: "Learners" },
  //   { value: 194, label: "Mentors" },
  //   { value: 57059315, label: "Lines of Code Submission" },
  //   { value: 1673, label: "Videos" },
  //   { value: 1673, label: "Videos" },
  // ];

  const stats = [
    {
      value: 100,
      label: "Students Who Started From Scratch & Now Build Real Projects",
    },
    { value: 10, label: "Real-World Projects (Not Just Practice Tasks)" },
    { value: 4, label: "Years of Staying Ahead in AI & Tech" },
    {
      value: 10,
      label: "Experts Who’ve Worked in the Industry — Now Teaching You",
    },
    { value: 10, label: "Tech Courses That Actually Make You Job-Ready" },
  ];

  const percentages = [
    {
      percent: 72,
      text: "of Learners complete their courses within 3 months",
    },
    {
      percent: 78,
      text: "of Learners could recollect the concepts faster",
    },
    {
      percent: 84,
      text: "of Learners have better understanding over complex topics",
    },
  ];

  return (
    <section ref={sectionRef} className="bg-white py-15 px-6">
      <div className="max-w-5xl mx-auto text-center space-y-4">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          We are proud of...
        </h2>

        {/* Top Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-10">
          {stats.map((item, index) => (
            <div key={index} className="bg-gray-100 rounded-sm py-4 px-4">
              <div className="text-2xl md:text-3xl font-bold text-[#27b95d]">
                {startAnimation && (
                  <CountUp
                    start={0}
                    end={item.value}
                    duration={3}
                    separator=""
                  />
                )}
              </div>
              <p className="text-gray-700 text-sm mt-2">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Bottom Percentage Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          {percentages.map((item, index) => (
            <div
              key={index}
              className="bg-gray-100 rounded-sm py-2 px-6 flex items-center gap-4 text-left"
            >
              <CircularProgress
                percentage={item.percent}
                startAnimation={startAnimation}
              />
              <Typewriter text={item.text} startAnimation={startAnimation} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import {
  FaLinkedinIn,
  FaYoutube,
  FaFacebookF,
  FaInstagram,
  FaGithub,
} from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";

// ── Data ───────────────────────────────────────────────────────────────────────
const quickLinks = [
  "Courses",
  "Blogs",
  "Data Challenges",
  "Hire Talent",
  "Contact Us",
];
const helpLinks = [
  "Refund Policy",
  "Terms & Conditions",
  "Privacy Policy",
  "Certificate Verification",
  "Business Inquiries",
];
const courseTopicsLeft = [
  "AI & Data Science",
  "Exploratory Data Analysis (EDA)",
  "Career Advice",
  "Conversations",
  "Data Analysis",
];
const courseTopicsRight = [
  "Deep Learning",
  "Julia",
  "Jupyter Notebook",
  "Machine Learning",
  "Matplotlib",
];

const socials = [
  { icon: FaLinkedinIn, href: "#", label: "LinkedIn" },
  { icon: FaYoutube, href: "#", label: "YouTube" },
  { icon: FaFacebookF, href: "#", label: "Facebook" },
  { icon: FaInstagram, href: "#", label: "Instagram" },
  { icon: FaGithub, href: "#", label: "GitHub" },
];

// ── Logo ───────────────────────────────────────────────────────────────────────
const Logo = () => (
  <div className="flex flex-col items-start">
    <div className="flex items-center gap-0">
      {/* C bracket */}
      <span
        className="text-white font-black leading-none"
        style={{
          fontSize: "52px",
          fontFamily: "monospace",
          letterSpacing: "-4px",
          lineHeight: 1,
        }}
      >
        {"<"}
      </span>
      {/* ODE */}
      <span
        className="text-white font-black"
        style={{
          fontSize: "30px",
          fontFamily: "'Segoe UI', Georgia, sans-serif",
          letterSpacing: "1px",
          lineHeight: 1,
        }}
      >
        ODE
      </span>
    </div>
    <span
      className="text-white font-black tracking-[6px] text-sm mt-0.5"
      style={{ fontFamily: "'Segoe UI', sans-serif", letterSpacing: "0.35em" }}
    >
      BASICS
    </span>
  </div>
);

// ── Link Item ──────────────────────────────────────────────────────────────────
const LinkItem = ({ label }) => (
  <li className="flex items-start gap-2">
    <FiArrowRight size={14} className="shrink-0 mt-0.5" color="#6b7280" />
    <a
      href="#"
      className="text-gray-400 text-[13px] leading-snug hover:text-white transition-colors duration-150"
      style={{ fontFamily: "'Segoe UI', sans-serif" }}
    >
      {label}
    </a>
  </li>
);

// ── Column Heading ─────────────────────────────────────────────────────────────
const ColHeading = ({ title }) => (
  <h4
    className="text-white font-bold text-[15px] mb-5"
    style={{ fontFamily: "'Segoe UI', Georgia, sans-serif" }}
  >
    {title}
  </h4>
);

// ── Main Footer ────────────────────────────────────────────────────────────────
export default function Footer() {
  return (
    <footer
      className="w-full"
      style={{ background: "#0f0e1a", fontFamily: "'Segoe UI', sans-serif" }}
    >
      {/* ── Top content ── */}
      <div className="max-w-6xl mx-auto px-6 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* ── Col 1: Logo + description ── */}
          <div className="flex flex-col gap-5">
            <Logo />
            <p
              className="text-gray-400 text-[13px] leading-relaxed"
              style={{ fontFamily: "'Segoe UI', sans-serif" }}
            >
              Learning knows no limits. Here's to your journey of seamless
              learning. Pick your preferred course from the list of paid &amp;
              free resources.
            </p>
          </div>

          {/* ── Col 2: Quick Links ── */}
          <div>
            <ColHeading title="Quick Links" />
            <ul className="flex flex-col gap-3">
              {quickLinks.map((l) => (
                <LinkItem key={l} label={l} />
              ))}
            </ul>
          </div>

          {/* ── Col 3: Help & Support ── */}
          <div>
            <ColHeading title="Help & Support" />
            <ul className="flex flex-col gap-3">
              {helpLinks.map((l) => (
                <LinkItem key={l} label={l} />
              ))}
            </ul>
          </div>

          {/* ── Col 4: Course Topics (2 sub-columns) ── */}
          <div>
            <ColHeading title="Course Topics" />
            <div className="grid grid-cols-2 gap-x-4">
              <ul className="flex flex-col gap-3">
                {courseTopicsLeft.map((l) => (
                  <LinkItem key={l} label={l} />
                ))}
              </ul>
              <ul className="flex flex-col gap-3">
                {courseTopicsRight.map((l) => (
                  <LinkItem key={l} label={l} />
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* ── Divider ── */}
      <div className="w-full h-px bg-gray-800" />

      {/* ── Bottom bar ── */}
      <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Copyright */}
        <p className="text-gray-500 text-[12.5px] text-center sm:text-left leading-relaxed">
          © 2026 Codebasics. Owned and operated by Learnerx EdTech Private
          Limited. <br className="hidden sm:block" />
          Technology partner:{" "}
          <a
            href="#"
            className="text-blue-400 hover:text-blue-300 transition-colors duration-150 underline underline-offset-2"
          >
            Atiiq Technologies
          </a>
        </p>

        {/* Social icons */}
        <div className="flex items-center gap-2.5">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200"
              style={{
                background: "#1e1d2e",
                border: "1px solid #2d2b45",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#7c3aed";
                e.currentTarget.style.border = "1px solid #7c3aed";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#1e1d2e";
                e.currentTarget.style.border = "1px solid #2d2b45";
                e.currentTarget.style.transform = "none";
              }}
            >
              <Icon size={14} color="#9ca3af" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

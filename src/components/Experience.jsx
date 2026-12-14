import React, { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Briefcase, MapPin, Calendar, ChevronDown } from "lucide-react";

const experiences = [
  {
    role: "Flutter Developer",
    company: "THC FZE (UAE)",
    location: "Remote",
    duration: "August 2026 – Present",
    responsibilities: [
      "Developed cross-platform applications for iOS, Android, Web, macOS and Windows using Flutter.",
      "Implemented features including AI integrations, WebSockets, live streaming, voice and video calling.",
      "Followed Agile/Scrum methodologies, participating in sprint planning and daily stand-ups.",
      "Managed application builds, testing and production releases using Fastlane, Codemagic, Firebase App Distribution and Shorebird, including app store deployments and updates.",
    ],
  },
  {
    role: "Flutter Developer",
    company: "Calyx Solutions UK Ltd",
    location: "Kolhapur",
    duration: "June 2025 – July 2026 (1 Year 1 Month)",
    responsibilities: [
      "Engineered 15+ international payment applications with end-to-end encryption, biometric authentication and Firebase push notifications, serving customers across the UK and Europe.",
      "Reviewed developers' pull requests and managed production releases, ensuring store-ready deployments.",
      "Interacted directly with clients and collaborated with QA, UI/UX designers and backend teams in an Agile/Scrum workflow with Jira to deliver well-tested features on schedule.",
      "Implemented unit, widget and integration tests to validate application functionality and improve code reliability.",
      "Integrated multiple payment gateways including Payceller, AccessMS, Volume and TrustPayments.",
    ],
  },
  {
    role: "Mobile Application Developer",
    company: "Quantum Infotech Private Ltd",
    location: "Kolhapur",
    duration: "December 2021 – June 2025 (3 Years 6 Months)",
    responsibilities: [
      "Built and maintained 9+ cross-platform mobile applications on Clean Architecture across multiple projects.",
      "Worked across native Android (Kotlin), native iOS (Swift) and cross-platform React Native applications.",
      "Worked with Node.js and Python backends, with MongoDB and PostgreSQL databases.",
      "Led a small app development team, overseeing delivery across multiple projects.",
    ],
  },
];

const VISIBLE_COUNT = 3;

const ExperienceCard = ({ exp, index }) => {
  const cardRef = useRef(null);
  const [expanded, setExpanded] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [3, -3]), {
    stiffness: 220,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-3, 3]), {
    stiffness: 220,
    damping: 26,
  });

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x / rect.width);
    mouseY.set(y / rect.height);
    el.style.setProperty("--x", `${x}px`);
    el.style.setProperty("--y", `${y}px`);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const hasMore = exp.responsibilities.length > VISIBLE_COUNT;
  const visibleItems = expanded
    ? exp.responsibilities
    : exp.responsibilities.slice(0, VISIBLE_COUNT);
  const hiddenCount = exp.responsibilities.length - VISIBLE_COUNT;

  return (
    <div className="relative sm:pl-16">
      {/* Timeline marker */}
      <div className="hidden sm:block absolute left-0 top-2">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: index * 0.1 + 0.1, type: "spring" }}
          className="relative w-5 h-5 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 shadow-lg shadow-blue-500/30 ring-4 ring-background"
        >
          <motion.span
            className="absolute inset-0 rounded-full bg-blue-400"
            animate={{ scale: [1, 1.8], opacity: [0.5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
          />
        </motion.div>
      </div>

      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative bg-card/80 md:backdrop-blur-sm p-6 lg:p-8 rounded-xl border border-border hover:border-blue-500/60 transition-[border-color,box-shadow] duration-300 shadow-lg hover:shadow-blue-500/20 overflow-hidden"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background:
              "radial-gradient(380px circle at var(--x, 50%) var(--y, 50%), rgba(59,130,246,0.08), transparent 70%)",
          }}
        />

        <div className="relative flex items-start gap-4 mb-5">
          <motion.div
            whileHover={{ rotate: 12, scale: 1.08 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className="bg-gradient-to-br from-blue-500 to-cyan-500 p-3 rounded-lg shadow-md"
          >
            <Briefcase className="w-6 h-6 text-white" />
          </motion.div>

          <div className="flex-1">
            <h3 className="text-xl lg:text-2xl font-bold text-foreground">
              {exp.role}
            </h3>
            <p className="text-blue-400 font-semibold text-lg">{exp.company}</p>

            <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-cyan-400" />
                <span>{exp.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-cyan-400" />
                <span>{exp.duration}</span>
              </div>
            </div>
          </div>
        </div>

        <ul className="relative space-y-2 mt-4">
          {visibleItems.map((item, i) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="flex items-start gap-3 text-muted-foreground"
            >
              <span className="text-cyan-400 mt-1">▹</span>
              <span>{item}</span>
            </motion.li>
          ))}
        </ul>

        <AnimatePresence initial={false}>
          {expanded && hasMore && (
            <motion.ul
              key="extra"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="relative space-y-2 overflow-hidden"
            >
              {exp.responsibilities.slice(VISIBLE_COUNT).map((item, i) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-muted-foreground pt-2"
                >
                  <span className="text-cyan-400 mt-1">▹</span>
                  <span>{item}</span>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>

        {hasMore && (
          <motion.button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            whileTap={{ scale: 0.96 }}
            className="relative mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors"
          >
            <motion.span
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.25 }}
            >
              <ChevronDown className="w-4 h-4" />
            </motion.span>
            {expanded ? "Show less" : `Show ${hiddenCount} more`}
          </motion.button>
        )}
      </motion.div>
    </div>
  );
};

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-3 lg:py-8 px-4 sm:px-6 lg:px-8 bg-muted/50"
    >
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-6 lg:mb-6"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Professional Experience
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full" />
          <p className="text-muted-foreground mt-4">
            Total Experience: <span className="text-cyan-400 font-semibold">5+ Years</span>
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <div className="relative space-y-10" style={{ perspective: 1200 }}>
          <div className="hidden sm:block absolute left-[9px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-blue-500 via-cyan-500/60 to-transparent" />

          {experiences.map((exp, index) => (
            <ExperienceCard key={exp.company} exp={exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

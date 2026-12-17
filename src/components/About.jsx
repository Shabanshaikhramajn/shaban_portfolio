import React, { useRef, useState, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useInView,
} from "framer-motion";
import {
  Code2,
  Smartphone,
  Globe,
  UploadCloud,
  ShieldCheck,
  Zap,
  Sparkles,
  Rocket,
  Trophy,
} from "lucide-react";

const CountUp = ({ value, suffix = "", duration = 1.4 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = null;
    let frame;
    const step = (ts) => {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / (duration * 1000), 1);
      setDisplay(Math.floor(progress * value));
      if (progress < 1) {
        frame = requestAnimationFrame(step);
      } else {
        setDisplay(value);
      }
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [isInView, value, duration]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
};

const FeatureCard = ({ feature, index }) => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.04, y: -8 }}
      whileTap={{ scale: 0.97 }}
      className="relative bg-card/80 hover:bg-card hover:border-blue-500/50 md:backdrop-blur-sm p-5 lg:p-6 rounded-xl border border-border transition-colors duration-300 shadow-lg hover:shadow-blue-500/20 group overflow-hidden cursor-default"
    >
      {/* Cursor-tracked spotlight */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(260px circle at var(--x, 50%) var(--y, 50%), rgba(59,130,246,0.14), transparent 70%)",
        }}
      />

      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-500 via-cyan-400 to-transparent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />

      <motion.div
        className="relative inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500/15 to-cyan-500/15 text-blue-400 mb-3"
        whileHover={{ rotate: 360, scale: 1.1 }}
        transition={{ duration: 0.5 }}
      >
        {feature.icon}
      </motion.div>

      <h3 className="relative text-lg lg:text-xl font-semibold mb-3 text-foreground group-hover:text-blue-400 transition-colors">
        {feature.title}
      </h3>

      <p className="relative text-sm lg:text-base text-muted-foreground group-hover:text-foreground/80 transition-colors">
        {feature.description}
      </p>
    </motion.div>
  );
};

const About = () => {
  const imageWrapRef = useRef(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [8, -8]), {
    stiffness: 200,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-8, 8]), {
    stiffness: 200,
    damping: 22,
  });

  const handleImageMouseMove = (e) => {
    const el = imageWrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleImageMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const features = [
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Mobile App Development",
      description:
        "Building scalable, high-performance mobile applications for Android and iOS using Flutter",
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Web Development",
      description:
        "Developing responsive and modern web applications using Flutter Web and REST APIs",
    },
    {
      icon: <Code2 className="w-8 h-8" />,
      title: "Clean & Scalable Code",
      description:
        "Writing maintainable, testable, and scalable code using best practices and design patterns",
    },
    {
      icon: <UploadCloud className="w-8 h-8" />,
      title: "App Deployment",
      description:
        "Publishing and maintaining production-ready apps on Google Play Store and Apple App Store with CI/CD integration",
    },
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: "Mobile App Security",
      description:
        "Implementing secure authentication, API protection, and data encryption to safeguard mobile applications",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Performance Optimization",
      description:
        "Optimizing Flutter applications for faster load times, smooth animations, and efficient memory usage",
    },
  ];

  return (
    <section
      id="about"
      className="py-6 lg:py-8 px-4 sm:px-6 lg:px-8 bg-muted/50"
    >
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-7 lg:mb-9"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold tracking-wider uppercase mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Get To Know Me
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-4xl font-bold mb-3">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 items-center mb-7 lg:mb-9">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
            style={{ perspective: 1000 }}
          >
            <div className="absolute -top-8 -left-8 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

            <motion.div
              ref={imageWrapRef}
              onMouseMove={handleImageMouseMove}
              onMouseLeave={handleImageMouseLeave}
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="relative"
            >
              <motion.img loading="lazy" decoding="async"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="relative w-full max-h-[520px] object-cover rounded-2xl shadow-2xl shadow-blue-500/20 border border-white/10"
                alt="Shabanali Shaikh receiving a recognition award from Calyx Solutions"
                src="/images/calyx_award.jpg"
              />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                whileHover={{ scale: 1.06 }}
                className="absolute -bottom-5 -left-5 bg-card/95 md:backdrop-blur-md border border-border rounded-xl px-5 py-3 shadow-xl flex items-center gap-3"
                style={{ transform: "translateZ(40px)" }}
              >
                <motion.div
                  className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white"
                  whileHover={{ rotate: 15 }}
                >
                  <Rocket className="w-5 h-5" />
                </motion.div>
                <div>
                  <p className="text-lg font-bold text-foreground leading-none">
                    <CountUp value={5} suffix="+ Years" />
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">Experience</p>
                </div>
              </motion.div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-10 lg:mt-12 flex items-start gap-2 text-xs lg:text-sm text-muted-foreground italic leading-relaxed"
            >
              <motion.span
                animate={{ rotate: [0, -8, 8, -8, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 3 }}
                className="shrink-0 mt-0.5"
              >
                <Trophy className="w-4 h-4 text-amber-400" />
              </motion.span>
              <span>
                Honored to be recognized by Calyx Solutions for dedication and
                excellence — a reflection of great teamwork, collaboration, and
                continuous growth.
              </span>
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-3 lg:space-y-4"
          >
            <p className="text-base sm:text-lg lg:text-lg text-muted-foreground leading-relaxed">
              I am a passionate{" "}
              <span className="text-blue-400 font-semibold">
                Flutter Developer
              </span>{" "}
              with over{" "}
              <span className="text-cyan-400 font-semibold">5+ years</span> of
              professional experience in building high-quality mobile and web
              applications.
            </p>

            <p className="text-base sm:text-lg lg:text-lg text-muted-foreground leading-relaxed">
              I have worked with organizations such as{" "}
              <span className="text-blue-400 font-semibold">
                THC FZE, Calyx Solutions UK Ltd and Quantum Infotech
              </span>{" "}
              as well as independently as a freelancer, delivering scalable
              Flutter solutions across multiple domains.
            </p>

            <p className="text-base sm:text-lg lg:text-lg text-muted-foreground leading-relaxed">
              My expertise includes REST API integration, Firebase services,
              and state management using{" "}
              <span className="text-blue-400 font-semibold">
                BLoC, GetX, and Provider
              </span>
              . I also specialize in deploying production-ready applications
              with a strong focus on performance, clean architecture, and user
              experience.
            </p>
          </motion.div>
        </div>

        {/* Feature Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Award,
  BadgeCheck,
  ExternalLink,
  Calendar,
  Hash,
  Maximize2,
} from "lucide-react";
import learnTubeCert from "@/assets/cert_learntube_dart_flutter.jpg";
import ibmCert from "@/assets/cert_ibm_flutter_dart.jpg";
import ImageGalleryModal from "@/components/ui/ImageGalleryModal";

const CERTIFICATIONS = [
  {
    title: "Dart and Flutter",
    issuer: "LearnTube.ai",
    subIssuer: "P.E.A.K.S. — Assessed in Real Job Scenarios",
    date: "26 Nov 2026",
    credentialLabel: "ID",
    credentialId: "LT-YXET-CJ4J",
    description:
      "Completed a practical, scenario-based skills assessment covering Dart and Flutter fundamentals, state management, and app-building patterns — evaluated against real job-task simulations rather than multiple-choice theory.",
    image: learnTubeCert,
    alt: "LearnTube.ai Certificate of Completion for Dart and Flutter, presented to Shabanali Shaikh",
    verifyUrl: null,
  },
  {
    title: "Flutter and Dart: Developing iOS, Android, and Mobile Apps",
    issuer: "IBM",
    subIssuer: "Offered through Coursera",
    date: "February 9, 2026",
    credentialLabel: "Credential ID",
    credentialId: "573I3IJFH7N4",
    description:
      "An IBM-authored course covering end-to-end Flutter and Dart development for iOS and Android — widgets, state management, native platform integration, and publishing production-ready cross-platform apps.",
    image: ibmCert,
    alt: "IBM Course Certificate via Coursera for Flutter and Dart: Developing iOS, Android, and Mobile Apps, awarded to Shabanali Ramjanali Shaikh",
    verifyUrl: "https://coursera.org/verify/573I3IJFH7N4",
  },
];

const CertCard = ({ cert, index, onView }) => {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [4, -4]), {
    stiffness: 220,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-4, 4]), {
    stiffness: 220,
    damping: 24,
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

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      whileHover={{ y: -6 }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="group relative bg-card/80 md:backdrop-blur-sm border border-border rounded-2xl overflow-hidden shadow-lg hover:shadow-blue-500/20 hover:border-blue-500/40 transition-[box-shadow,border-color] duration-300 flex flex-col"
    >
      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(320px circle at var(--x, 50%) var(--y, 50%), rgba(59,130,246,0.10), transparent 70%)",
        }}
      />

      <div className="bg-muted/40 p-4 sm:p-5">
        <button
          type="button"
          onClick={() => onView(cert)}
          aria-label={`View ${cert.title} certificate full size`}
          className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-border/60 bg-white cursor-zoom-in"
        >
          <img loading="lazy" decoding="async"
            src={cert.image}
            alt={cert.alt}
            className="absolute inset-0 w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/30 transition-colors duration-300 flex items-center justify-center">
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              whileHover={{ scale: 1.08 }}
              className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/80 text-white text-xs font-semibold md:backdrop-blur-sm"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              View Certificate
            </motion.span>
          </div>
        </button>
      </div>

      <div className="p-6 lg:p-7 flex flex-col flex-1">
        <div className="flex items-start gap-3 mb-3">
          <motion.div
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.5 }}
            className="w-10 h-10 shrink-0 rounded-xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-blue-400"
          >
            <Award className="w-5 h-5" />
          </motion.div>
          <div>
            <h3 className="text-lg lg:text-xl font-bold text-foreground leading-snug">
              {cert.title}
            </h3>
            <p className="text-sm text-muted-foreground">
              {cert.issuer}
              {cert.subIssuer ? ` · ${cert.subIssuer}` : ""}
            </p>
          </div>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
          {cert.description}
        </p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground mb-4">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-cyan-400" />
            {cert.date}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Hash className="w-3.5 h-3.5 text-cyan-400" />
            {cert.credentialLabel}: {cert.credentialId}
          </span>
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2">
          {cert.verifyUrl && (
            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors"
            >
              <BadgeCheck className="w-4 h-4" />
              Verify Credential
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          <button
            type="button"
            onClick={() => onView(cert)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-blue-400 transition-colors"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            View Certificate
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const Certifications = () => {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryTitle, setGalleryTitle] = useState("");
  const [activeImage, setActiveImage] = useState(null);

  const openCertificate = (cert) => {
    setActiveImage(cert.image);
    setGalleryTitle(cert.title);
    setGalleryOpen(true);
  };

  return (
    <section id="certifications" className="py-4 lg:py-16 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 lg:mb-14"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Certifications
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full mb-4" />
          <p className="text-muted-foreground max-w-xl mx-auto text-sm sm:text-base">
            Verified, hands-on validation of my Flutter and Dart skills. Tap a
            certificate to view it full size.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8" style={{ perspective: 1200 }}>
          {CERTIFICATIONS.map((cert, index) => (
            <CertCard
              key={cert.credentialId}
              cert={cert}
              index={index}
              onView={openCertificate}
            />
          ))}
        </div>
      </div>

      <ImageGalleryModal
        isOpen={galleryOpen}
        images={activeImage ? [activeImage] : []}
        title={galleryTitle}
        currentIndex={0}
        setCurrentIndex={() => {}}
        onClose={() => setGalleryOpen(false)}
      />
    </section>
  );
};

export default Certifications;

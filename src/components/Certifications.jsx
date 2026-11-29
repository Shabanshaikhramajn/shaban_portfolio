import React from "react";
import { motion } from "framer-motion";
import { Award, BadgeCheck, ExternalLink, Calendar, Hash } from "lucide-react";
import learnTubeCert from "@/assets/cert_learntube_dart_flutter.jpg";
import ibmCert from "@/assets/cert_ibm_flutter_dart.jpg";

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

const Certifications = () => {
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
            Verified, hands-on validation of my Flutter and Dart skills.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {CERTIFICATIONS.map((cert, index) => (
            <motion.div
              key={cert.credentialId}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              whileHover={{ y: -6 }}
              className="group bg-card/80 backdrop-blur-sm border border-border rounded-2xl overflow-hidden shadow-lg hover:shadow-blue-500/20 transition-shadow duration-300 flex flex-col"
            >
              <div className="bg-muted/40 p-4 sm:p-5">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-border/60 bg-white">
                  <img
                    src={cert.image}
                    alt={cert.alt}
                    className="absolute inset-0 w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div className="p-6 lg:p-7 flex flex-col flex-1">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 shrink-0 rounded-xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
                    <Award className="w-5 h-5" />
                  </div>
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

                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors mt-auto"
                  >
                    <BadgeCheck className="w-4 h-4" />
                    Verify Credential
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;

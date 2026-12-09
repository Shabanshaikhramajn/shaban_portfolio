import React from "react";
import { motion } from "framer-motion";
import {
  Zap,
  Layers,
  Code2,
  GitBranch,
  Blocks,
  Server,
  Database,
  Wrench,
  FlaskConical,
  Bot,
} from "lucide-react";

const Skills = () => {
  const skillGroups = [
    {
      title: "Frameworks",
      icon: <Layers className="w-4 h-4" />,
      color: "from-blue-500 to-cyan-500",
      items: ["Flutter", "FlutterFlow", "Jetpack Compose", "SwiftUI", "React Native"],
    },
    {
      title: "Languages",
      icon: <Code2 className="w-4 h-4" />,
      color: "from-sky-500 to-blue-500",
      items: ["Dart", "Kotlin", "Java", "Swift", "Python", "JavaScript"],
    },
    {
      title: "State Management",
      icon: <GitBranch className="w-4 h-4" />,
      color: "from-purple-500 to-pink-500",
      items: ["BLoC", "Cubit", "Provider", "GetX", "Riverpod", "Redux"],
    },
    {
      title: "Architecture",
      icon: <Blocks className="w-4 h-4" />,
      color: "from-indigo-500 to-purple-500",
      items: [
        "Clean Architecture",
        "MVVM",
        "MVC",
        "Offline-First Architecture",
        "Feature-First Architecture",
      ],
    },
    {
      title: "Backend & BaaS",
      icon: <Server className="w-4 h-4" />,
      color: "from-emerald-500 to-green-500",
      items: ["REST API", "Node.js", "Express.js", "FastAPI", "Firebase", "Supabase", "GraphQL"],
    },
    {
      title: "Database",
      icon: <Database className="w-4 h-4" />,
      color: "from-teal-500 to-cyan-500",
      items: ["PostgreSQL", "MySQL", "MongoDB", "SQLite / Room", "Hive"],
    },
    {
      title: "DevOps & Tools",
      icon: <Wrench className="w-4 h-4" />,
      color: "from-orange-500 to-amber-500",
      items: [
        "Git / GitHub",
        "GitLab",
        "Bitbucket",
        "Codemagic",
        "Jenkins",
        "Linux",
        "Docker",
        "CI/CD",
        "Fastlane",
      ],
    },
    {
      title: "Testing",
      icon: <FlaskConical className="w-4 h-4" />,
      color: "from-rose-500 to-pink-500",
      items: ["Unit Testing", "Widget Testing", "Integration Testing", "Golden Tests"],
    },
    {
      title: "AI Tools",
      icon: <Bot className="w-4 h-4" />,
      color: "from-fuchsia-500 to-purple-500",
      items: ["Claude", "Copilot", "Cursor", "Firebase ML", "TensorFlow Lite", "ChatGPT", "Figma MCP"],
    },
  ];

  return (
    <section id="skills" className="py-10 lg:py-14 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        {/* Heading */}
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
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-semibold tracking-wider uppercase mb-4"
          >
            <Zap className="w-3.5 h-3.5" />
            Technical Expertise
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-4xl font-bold mb-3">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Skills & Technologies
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        {/* Compact Skill Category Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -4 }}
              className="relative overflow-hidden bg-card/80 md:backdrop-blur-sm p-3.5 lg:p-4 rounded-xl border border-border hover:border-blue-500/50 transition-all duration-300 shadow-md hover:shadow-blue-500/10 group"
            >
              <div
                className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${group.color} scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500`}
              />

              <div className="flex items-center gap-2 mb-2.5">
                <div
                  className={`w-7 h-7 shrink-0 rounded-lg bg-gradient-to-br ${group.color} flex items-center justify-center text-white shadow`}
                >
                  {group.icon}
                </div>
                <h3 className="text-sm font-semibold text-foreground tracking-wide">
                  {group.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-full text-[11px] leading-none font-medium bg-muted/70 border border-border text-foreground/85 hover:border-blue-400/50 hover:text-foreground transition-colors cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

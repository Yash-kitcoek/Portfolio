import { motion } from "framer-motion";
import { Section } from "./Section";
import { Code, Brain, Layers, Trophy } from "lucide-react";

const stats = [
  { icon: Code, label: "LeetCode Problems Solved", value: "200+" },
  { icon: Brain, label: "CGPA · B.Tech (AI & ML)", value: "8.2" },
  { icon: Layers, label: "Primary Stack", value: "MERN" },
  { icon: Trophy, label: "Hackathon & Competition Awards", value: "4" },
];

export function About() {
  return (
    <Section id="about" index="01" eyebrow="About Me" title="The story behind the code" subtitle="Builder. Independent shipper. Curious about ML.">
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-3 glass rounded-3xl p-8 md:p-10"
        >
          <p className="text-foreground/90 leading-relaxed mb-4">
            I'm <span className="text-gradient font-semibold">Yash Gaikwad</span>, a B.Tech Computer Science &amp; Engineering student specialising in <span className="text-foreground font-medium">Artificial Intelligence &amp; Machine Learning</span> at Kolhapur Institute of Technology (CGPA 8.2, graduating 2028). I design, build, and deploy full-stack and AI-powered systems end-to-end — from database schema through production deployment.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-4">
            As a Full Stack Developer Intern at Ricoz Innovation I built SolarFlow OS — a role-based solar installation workflow platform on Next.js, Express and MongoDB. My own projects include NutriVision (YOLO food detection, Whisper voice logging and RAG diet coaching), Thinkly (a RAG study assistant) and Lumora (an AI productivity platform), all live and deployed, alongside a property rental platform, a campus lost &amp; found portal and AI tools for video and knowledge retrieval.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            I've solved 200+ problems on LeetCode, won and placed at several hackathons, and I'm looking for an SDE, Full-Stack or AI/ML internship where I can ship real features from day one.
          </p>
        </motion.div>

        <div className="lg:col-span-2 grid grid-cols-2 gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-5 hover:border-gradient transition-all hover:-translate-y-1"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-primary grid place-items-center mb-3">
                <s.icon className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="text-2xl font-display font-bold">{s.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

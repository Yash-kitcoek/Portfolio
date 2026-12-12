import { motion } from "framer-motion";
import { Section } from "./Section";
import { Award, Trophy, Code2, Users } from "lucide-react";

const achievements = [
  { title: "1st Place", event: "HACKHIVE-2K26 National Hackathon" },
  { title: "Runner-Up", event: "Technovation 1.0 Hackathon" },
  { title: "Finalist", event: "KLE Hackathon" },
  { title: "1st Runner-Up", event: "KIT PBL Competition" },
];

const certs = [
  { title: "Full Stack Web Development", platform: "Apna College" },
  { title: "DSA in C++", platform: "Apna College" },
  { title: "Python Bootcamp Certificate", platform: "Code with Harry" },
];

export function Certifications() {
  return (
    <Section
      id="achievements"
      index="08"
      eyebrow="Achievements"
      title="Achievements & Certifications"
      subtitle="Hackathons, competitive coding and continuous learning."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto mb-5">
        {achievements.map((a, i) => (
          <motion.div
            key={a.event}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="glass rounded-2xl p-6 flex flex-col gap-3 hover:shadow-glow-accent transition-all"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-primary grid place-items-center shadow-glow">
              <Trophy className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-base text-gradient">{a.title}</h3>
              <p className="text-sm text-muted-foreground mt-0.5 leading-snug">{a.event}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.a
        href="https://leetcode.com/u/Yash__12345/"
        target="_blank"
        rel="noreferrer"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="glass rounded-2xl p-6 max-w-5xl mx-auto mb-5 flex gap-4 items-center hover:shadow-glow transition-all"
      >
        <div className="w-14 h-14 rounded-2xl bg-gradient-primary grid place-items-center shrink-0 shadow-glow">
          <Code2 className="w-6 h-6 text-primary-foreground" />
        </div>
        <div className="min-w-0">
          <h3 className="font-display font-semibold text-base leading-snug">LeetCode — 200+ Problems Solved</h3>
          <p className="text-sm text-primary mt-0.5">leetcode.com/u/Yash__12345</p>
        </div>
      </motion.a>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
        {certs.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass rounded-2xl p-6 flex gap-4 items-center hover:shadow-glow-accent transition-all"
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-primary grid place-items-center shrink-0 shadow-glow">
              <Award className="w-6 h-6 text-primary-foreground" />
            </div>
            <div className="min-w-0">
              <h3 className="font-display font-semibold text-base leading-snug">{c.title}</h3>
              <p className="text-sm text-primary mt-0.5">{c.platform}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="glass rounded-2xl p-5 max-w-5xl mx-auto mt-5 flex flex-wrap items-center gap-3"
      >
        <Users className="w-4 h-4 text-primary shrink-0" />
        <span className="text-xs uppercase tracking-wider text-muted-foreground shrink-0">Extracurriculars:</span>
        <span className="text-sm text-foreground/90">
          Member, Rotaract Club — KIT Sunshine (events, coordination, community service)
        </span>
      </motion.div>
    </Section>
  );
}

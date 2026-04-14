import { motion } from "framer-motion";

const principles = [
  {
    label: "Consistency",
    value: "Every. Single. Day.",
    accent: "#00f0ff",
  },
  {
    label: "Discipline",
    value: "Discipline > Motivation",
    accent: "#b14cff",
  },
  {
    label: "Growth",
    value: "Progressive Overload",
    accent: "#ff2d95",
  },
];

export default function Fitness() {
  return (
    <section className="relative py-28 px-6 bg-[#040407]">
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-[#00f0ff]/50 mb-3">
            05 — Philosophy
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            The <span className="text-gradient">Iron</span> Mindset
          </h2>
        </motion.div>

        {/* Quote */}
        <motion.blockquote
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <p className="text-white/30 text-lg leading-relaxed italic font-light">
            &ldquo;The same discipline it takes to show up at 6 AM for a workout
            is the discipline that ships production code at midnight. The iron
            doesn&apos;t lie, and neither does the terminal.&rdquo;
          </p>
        </motion.blockquote>

        {/* Principle cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {principles.map((p, i) => (
            <motion.div
              key={p.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass rounded-xl p-6 text-center"
            >
              {/* Accent dot */}
              <div
                className="w-2 h-2 rounded-full mx-auto mb-4"
                style={{ backgroundColor: p.accent }}
              />
              <p className="text-xs uppercase tracking-[0.2em] text-white/25 mb-2">
                {p.label}
              </p>
              <p className="text-lg font-semibold text-white/70">{p.value}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

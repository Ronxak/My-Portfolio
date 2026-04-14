import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: "easeOut" },
  }),
};

export default function About() {
  return (
    <section id="about" className="relative py-28 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          custom={0}
          variants={fadeUp}
          className="mb-16"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-[#00f0ff]/50 mb-3">
            01 — About
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            A bit about <span className="text-gradient">me</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left — Bio */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            custom={1}
            variants={fadeUp}
            className="lg:col-span-3 space-y-5 text-white/50 leading-relaxed"
          >
            <p>
              I&apos;m a developer who sits at the intersection of{" "}
              <span className="text-white/80">artificial intelligence</span> and{" "}
              <span className="text-white/80">full-stack engineering</span>. I believe
              the most impactful software is built when cutting-edge AI meets
              thoughtful user experience.
            </p>
            <p>
              My work spans from building multi-agent AI systems with LLMs to
              crafting polished React interfaces. I&apos;m passionate about RAG
              pipelines, agentic workflows, and making complex technology feel
              effortless.
            </p>
            <p>
              Outside of code, I&apos;m a firm believer in discipline — whether
              that&apos;s hitting the gym consistently or shipping features on
              time. The mindset is the same.
            </p>
          </motion.div>

          {/* Right — Quick stats */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            custom={2}
            variants={fadeUp}
            className="lg:col-span-2 space-y-4"
          >
            {[
              { label: "Focus", value: "AI System + Full Stack Engineering" },
              { label: "Stack", value: "React, Python, FastAPI" },
              { label: "AI Tools", value: "LLM, RAG, Agentic Workflows" },
              { label: "Mindset", value: "Build. Ship. Iterate." },
            ].map((item) => (
              <div
                key={item.label}
                className="glass rounded-xl px-5 py-4 flex justify-between items-center"
              >
                <span className="text-sm text-white/30">{item.label}</span>
                <span className="text-sm text-white/70 font-medium">{item.value}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

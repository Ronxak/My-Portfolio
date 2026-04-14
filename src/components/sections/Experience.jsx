import { motion } from "framer-motion";

const items = [
  {
    title: "Team AI Systems Development",
    description:
      "Designed and deployed intelligent AI applications including multi-agent systems and RAG pipelines. Built end-to-end workflows integrating LLMs, vector search, and real-time inference for practical use cases.",
  },
  {
    title: "Full Stack Engineering",
    description:
      "Developed scalable web applications using modern frontend and backend technologies, focusing on performance, responsiveness, and seamless user experience.",
  },
  {
    title: "Project Execution & Delivery",
    description:
      "Independently built and shipped multiple AI-driven projects from idea to deployment, handling architecture design, implementation, and optimization.",
  },
  {
    title: "System Optimization",
    description:
      "Improved system efficiency by optimizing API responses, reducing latency in RAG pipelines, and structuring backend services for better scalability.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" },
  }),
};

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-[#00f0ff]/50 mb-3">
            04 — Experience
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Leadership & <span className="text-gradient">Growth</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-white/5 -translate-x-1/2" />

          <div className="space-y-12">
            {items.map((item, i) => (
              <motion.div
                key={item.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                variants={fadeUp}
                className={`relative flex ${i % 2 === 0 ? "md:justify-start" : "md:justify-end"
                  }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 w-2.5 h-2.5 rounded-full bg-[#050508] border border-[#00f0ff]/30 -translate-x-1/2 mt-6 z-10" />

                <div
                  className={`glass rounded-xl p-6 ml-8 md:ml-0 ${i % 2 === 0 ? "md:mr-[calc(50%+2rem)]" : "md:ml-[calc(50%+2rem)]"
                    } max-w-md`}
                >
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-white/40 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

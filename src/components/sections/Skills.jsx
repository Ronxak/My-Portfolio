import { motion } from "framer-motion";
import skillsData from "../../data/skills.json";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.05, ease: "easeOut" },
  }),
};

/* Group skills by category */
function groupByCategory(skills) {
  return skills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill.name);
    return acc;
  }, {});
}

export default function Skills() {
  const grouped = groupByCategory(skillsData);

  return (
    <section id="skills" className="relative py-28 px-6">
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
            02 — Skills
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Tech <span className="text-gradient">Arsenal</span>
          </h2>
        </motion.div>

        {/* Category groups */}
        <div className="space-y-10">
          {Object.entries(grouped).map(([category, skills], catIdx) => (
            <div key={category}>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: catIdx * 0.1 }}
                className="text-xs tracking-[0.2em] uppercase text-white/20 mb-4"
              >
                {category}
              </motion.p>
              <div className="flex flex-wrap gap-3">
                {skills.map((name, i) => (
                  <motion.div
                    key={name}
                    custom={i + catIdx * 5}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    whileHover={{
                      y: -4,
                      borderColor: "rgba(0, 240, 255, 0.3)",
                      boxShadow: "0 0 20px rgba(0, 240, 255, 0.08)",
                    }}
                    className="glass px-5 py-2.5 rounded-xl text-sm text-white/60 cursor-default transition-colors duration-200"
                  >
                    {name}
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

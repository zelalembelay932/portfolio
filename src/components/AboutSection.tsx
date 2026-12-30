import { m as motion } from "framer-motion";
import { MapPin, GraduationCap, Code2, Database, Layers } from "lucide-react";
import { SiWordpress } from "react-icons/si";
import { PERSONAL } from "@/lib/data";
import { ProfileImage } from "@/components/ProfileImage";

const fiu = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const SPECIALTY_TEXT_CLASS =
  "font-semibold text-foreground";

const HIGHLIGHTS = [
  { icon: SiWordpress, title: "WordPress Specialist", desc: "Custom themes, WooCommerce stores, and plugin development for real business clients.", color: "oklch(0.70 0.18 195)" },
  { icon: Code2, title: "Full-Stack Systems", desc: "AI-powered Node.js applications, Python Flask systems, REST APIs, and database-driven tools.", color: "oklch(0.68 0.22 270)" },
  { icon: Database, title: "Database-First Thinking", desc: "MySQL schema design, relational modeling, and optimized queries for reliable, fast data.", color: "oklch(0.68 0.20 160)" },
  { icon: Layers, title: "Clean & Maintainable Code", desc: "Every project is built with structure, documentation, and long-term maintainability in mind.", color: "oklch(0.72 0.20 45)" },
];

export function AboutSection() {
  return (
    <section className="relative py-24 lg:py-32 bg-background overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/4 blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Label */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fiu}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-4"
        >
          <div className="h-px w-12 bg-primary/60" />
          <span className="text-primary text-sm font-mono font-medium tracking-wider uppercase">
            01. About Me
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
          {/* LEFT — Photo + quick info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fiu}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 flex flex-col items-center lg:items-start gap-6"
          >
            {/* Photo */}
            <div className="relative">
              <div
                className="w-48 h-48 lg:w-56 lg:h-56 rounded-2xl overflow-hidden border-2"
                style={{ borderColor: "oklch(0.70 0.18 195 / 0.4)" }}
              >
                <ProfileImage
                  alt="Zelalem Belay"
                  sizes="(min-width: 1024px) 224px, 192px"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Corner badge */}
              <div
                className="absolute -bottom-3 -right-3 px-3 py-1.5 rounded-xl border text-xs font-mono font-medium shadow-lg"
                style={{
                  background: "oklch(0.12 0.015 240)",
                  borderColor: "oklch(0.70 0.18 195 / 0.4)",
                  color: "oklch(0.70 0.18 195)",
                  backdropFilter: "blur(10px)",
                }}
              >
                Open to Work ✓
              </div>
            </div>

            {/* Quick info card */}
            <div
              className="w-full p-5 rounded-2xl border border-border/50 bg-card/50"
              style={{ backdropFilter: "blur(10px)" }}
            >
              <div className="space-y-3">
                {[
                  { label: "Name", value: PERSONAL.name },
                  { label: "Role", value: PERSONAL.role },
                  { label: "Location", value: PERSONAL.location, icon: MapPin },
                  {
                    label: "Education",
                    value: "Adama Polytechnic College",
                    icon: GraduationCap,
                  },
                  { label: "Email", value: PERSONAL.email },
                ].map(({ label, value, icon: Icon }) => (
                  <div key={label} className="flex items-start gap-2">
                    <span className="text-xs text-muted-foreground w-20 shrink-0 pt-0.5">
                      {label}
                    </span>
                    <div className="flex items-center gap-1">
                      {Icon && (
                        <Icon className="w-3 h-3 text-primary shrink-0" />
                      )}
                      <span className="text-xs font-medium text-foreground">
                        {value}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* RIGHT — Text */}
          <div className="lg:col-span-3">
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fiu}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Passionate About{" "}
              <span
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.70 0.18 195) 0%, oklch(0.68 0.22 270) 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Building Real Things
              </span>
            </motion.h2>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fiu}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4 text-muted-foreground leading-relaxed mb-8"
            >
              <p>
                I'm <strong className="font-semibold text-foreground">Zelalem Belay</strong>,
                an <strong className={SPECIALTY_TEXT_CLASS}>AI-Powered Full-Stack Application Developer</strong> and{" "}
                <strong className={SPECIALTY_TEXT_CLASS}>WordPress Developer</strong> passionate about turning ideas into powerful digital solutions.
              </p>
              <p>
                I help businesses and individuals build modern websites, intelligent web applications, and custom software that solve real-world problems. From developing AI-powered platforms to creating professional business websites, I combine technical skills, creative thinking, and practical problem-solving to deliver meaningful results.
              </p>
              <p>
                <strong className={SPECIALTY_TEXT_CLASS}>AI-Powered Application Development:</strong>{" "}
                I build modern full-stack applications using React, JavaScript, Node.js, Express.js, and MySQL. I also integrate AI technologies such as Google Gemini, conversational AI, semantic search, and Retrieval-Augmented Generation (RAG) to create smarter applications that go beyond traditional web development.
              </p>
              <p>
                <strong className={SPECIALTY_TEXT_CLASS}>WordPress Website Development:</strong>{" "}
                I design and develop professional, responsive WordPress websites using Elementor, custom HTML, CSS, JavaScript, and essential plugins. Whether you need a corporate website, e-commerce store, business portfolio, or a customized WordPress solution, I focus on creating websites that look professional and work effectively.
              </p>
              <p>
                My experience also includes Python Flask applications, database-driven management systems, API integrations, and custom business solutions. My project work spans biotechnology, fashion, business platforms, and educational systems.
              </p>
              <p>
                I believe great development is more than writing code. It's about understanding your goals, choosing the right technology, and delivering reliable solutions that create real value.
              </p>
              <p className="font-medium text-foreground">
                Have an idea or a project in mind? Let's turn it into something meaningful.
              </p>
            </motion.div>

            {/* Highlights grid */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fiu}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid sm:grid-cols-2 gap-4"
            >
              {HIGHLIGHTS.map((h, i) => {
                const Icon = h.icon;
                return (
                  <motion.div
                    key={h.title}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fiu}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                    className="group p-4 rounded-xl border border-border/50 bg-card/40 hover:border-primary/25 transition-all duration-300"
                    style={{ backdropFilter: "blur(10px)" }}
                  >
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center mb-3"
                      style={{
                        background: `${h.color}18`,
                        border: `1px solid ${h.color}28`,
                      }}
                    >
                      <Icon className="w-4 h-4" style={{ color: h.color }} />
                    </div>
                    <h3 className="text-sm font-semibold text-foreground mb-1">
                      {h.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {h.desc}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

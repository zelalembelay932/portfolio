import { useState, type ReactNode } from "react";
import { AnimatePresence, m as motion } from "framer-motion";
import { EDUCATION, EDUCATION_CERTIFICATES, EVANGADI_EDUCATION } from "@/lib/data";
import { Award, BookOpen, CheckCircle2, ChevronDown, ExternalLink, GraduationCap, MapPin } from "lucide-react";

const fiu = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0 } };

function EducationCard({
  alignment,
  delay,
  info,
  details,
}: {
  alignment: "left" | "right";
  delay: number;
  info: ReactNode;
  details: ReactNode;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={fiu}
      transition={{ duration: 0.6, delay }}
      className={`relative w-full overflow-hidden rounded-2xl border border-primary/25 p-8 lg:w-3/4 ${alignment === "left" ? "lg:self-start" : "lg:self-end"}`}
      style={{ background: "rgba(255,255,255,0.02)", backdropFilter: "blur(15px)" }}
    >
      <div
        className="absolute left-0 right-0 top-0 h-0.5"
        style={{ background: "linear-gradient(90deg, oklch(0.70 0.18 195), oklch(0.68 0.22 270), transparent)" }}
      />
      <div
        className="absolute bottom-0 left-0 top-0 w-0.5"
        style={{ background: "linear-gradient(180deg, oklch(0.70 0.18 195), transparent)" }}
      />

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">{info}</div>
        <div className="lg:col-span-2">{details}</div>
      </div>

      <div
        className="pointer-events-none absolute inset-0 rounded-2xl"
        style={{ boxShadow: "inset 0 0 60px oklch(0.70 0.18 195 / 0.04)" }}
      />
    </motion.div>
  );
}

function LearningAreasAccordion() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button
        type="button"
        className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-primary/25 bg-primary/5 px-3 py-2 text-left text-xs font-semibold text-primary transition-colors hover:bg-primary/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        aria-expanded={isOpen}
        aria-controls="evangadi-learning-areas"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span>View learning areas and technologies</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>
      <div id="evangadi-learning-areas" aria-hidden={!isOpen}>
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              key="learning-areas"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="space-y-5 pt-4">
                {EVANGADI_EDUCATION.learningAreas.map((area) => (
                  <div key={area.category}>
                    <h4 className="mb-2 font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      {area.category}
                    </h4>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {area.skills.map((skill) => (
                        <div key={skill} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0"
                            style={{ color: "oklch(0.68 0.20 160)" }}
                            aria-hidden="true"
                          />
                          {skill}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function CertificateCard({ certificate }: { certificate: (typeof EDUCATION_CERTIFICATES)[number] }) {
  const hasCertificateUrl = certificate.credentialUrl.trim().length > 0;

  return (
    <article
      className="rounded-xl border border-border/40 bg-card/40 p-5"
      style={{ backdropFilter: "blur(10px)" }}
    >
      <div className="mb-3 flex items-start justify-between gap-4">
        <div>
          <p className="mb-1 text-xs text-muted-foreground">{certificate.institution}</p>
          <h4 className="text-sm font-semibold text-foreground">{certificate.title}</h4>
        </div>
        {certificate.period && (
          <span className="shrink-0 rounded-full border border-primary/25 bg-primary/5 px-2 py-1 font-mono text-[11px] text-primary">
            {certificate.period}
          </span>
        )}
      </div>

      {certificate.image ? (
        <a
          href={certificate.image}
          target="_blank"
          rel="noopener noreferrer"
          className="mb-4 block overflow-hidden rounded-lg border border-border/40 bg-card/40"
          aria-label={`Open ${certificate.title} certificate image in a new tab`}
        >
          <img
            src={certificate.image}
            alt={`${certificate.title} certificate from ${certificate.institution}`}
            width={840}
            height={594}
            className="max-h-56 w-full object-contain"
            loading="lazy"
            decoding="async"
          />
        </a>
      ) : (
        <div className="mb-4 flex h-36 flex-col items-center justify-center gap-2 rounded-lg border border-border/40 bg-card/40 text-center text-xs text-muted-foreground">
          <Award className="h-6 w-6 text-primary/70" aria-hidden="true" />
          <span>Certificate</span>
        </div>
      )}

      {certificate.summary && (
        <p className="mb-4 text-xs leading-relaxed text-muted-foreground">{certificate.summary}</p>
      )}

      {certificate.skills && certificate.skills.length > 0 && (
        <div className="mb-4 space-y-2">
          {certificate.skills.map((skill) => (
            <div key={skill} className="flex items-start gap-2 text-xs text-muted-foreground">
              <CheckCircle2
                className="mt-0.5 h-3.5 w-3.5 shrink-0"
                style={{ color: "oklch(0.68 0.20 160)" }}
                aria-hidden="true"
              />
              {skill}
            </div>
          ))}
        </div>
      )}

      {hasCertificateUrl ? (
        <a
          href={certificate.credentialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold text-primary transition-colors hover:text-primary/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          View certificate
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      ) : (
        <span className="inline-flex min-h-11 items-center text-xs font-semibold text-muted-foreground" aria-disabled="true">
          Certificate link unavailable
        </span>
      )}
    </article>
  );
}

export function EducationSection() {
  return (
    <section className="relative overflow-hidden bg-background py-24 lg:py-32">
      <div className="absolute left-1/2 top-0 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-primary/3 blur-[130px]" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fiu}
          transition={{ duration: 0.5 }}
          className="mb-4 flex items-center gap-3"
        >
          <div className="h-px w-12 bg-primary/60" />
          <span className="font-mono text-sm font-medium uppercase tracking-wider text-primary">05. Education</span>
        </motion.div>

        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fiu}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12 text-3xl font-bold sm:text-4xl lg:text-5xl"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Academic{" "}
          <span
            style={{
              background: "linear-gradient(135deg, oklch(0.70 0.18 195) 0%, oklch(0.68 0.22 270) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Background
          </span>
        </motion.h2>

        <div className="flex flex-col space-y-6">
          <EducationCard
            alignment="left"
            delay={0.2}
            info={
              <>
                <div
                  className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl"
                  style={{ background: "oklch(0.70 0.18 195 / 0.12)", border: "1px solid oklch(0.70 0.18 195 / 0.25)" }}
                >
                  <GraduationCap className="h-7 w-7" style={{ color: "oklch(0.70 0.18 195)" }} aria-hidden="true" />
                </div>
                <h3 className="mb-1 text-xl font-bold text-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {EDUCATION.institution}
                </h3>
                <p className="mb-3 text-sm font-semibold" style={{ color: "oklch(0.70 0.18 195)" }}>
                  {EDUCATION.degree}
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{EDUCATION.period}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{EDUCATION.location}</span>
                  </div>
                </div>
              </>
            }
            details={
              <>
                <p className="mb-5 text-sm leading-relaxed text-muted-foreground">{EDUCATION.description}</p>
                <p className="mb-3 font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Areas of Study
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {EDUCATION.highlights.map((highlight) => (
                    <div key={highlight} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0"
                        style={{ color: "oklch(0.68 0.20 160)" }}
                        aria-hidden="true"
                      />
                      {highlight}
                    </div>
                  ))}
                </div>
              </>
            }
          />

          <EducationCard
            alignment="right"
            delay={0.3}
            info={
              <>
                <div
                  className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl"
                  style={{ background: "oklch(0.70 0.18 195 / 0.12)", border: "1px solid oklch(0.70 0.18 195 / 0.25)" }}
                >
                  <GraduationCap className="h-7 w-7" style={{ color: "oklch(0.70 0.18 195)" }} aria-hidden="true" />
                </div>
                <h3 className="mb-1 text-xl font-bold text-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {EVANGADI_EDUCATION.institution}
                </h3>
                <p className="mb-3 text-sm font-semibold" style={{ color: "oklch(0.70 0.18 195)" }}>
                  {EVANGADI_EDUCATION.program}
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{EVANGADI_EDUCATION.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{EVANGADI_EDUCATION.status}</span>
                  </div>
                </div>
                <a
                  href={EVANGADI_EDUCATION.repository}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center gap-2 text-xs font-semibold text-primary transition-colors hover:text-primary/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  Explore bootcamp repository
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </>
            }
            details={
              <>
                <p className="mb-5 text-sm leading-relaxed text-muted-foreground">{EVANGADI_EDUCATION.description}</p>
                <p className="mb-3 font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Areas of Study &amp; Technologies
                </p>
                <LearningAreasAccordion />
              </>
            }
          />
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fiu}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-6 flex max-w-4xl items-start gap-4 rounded-xl border border-border/40 bg-card/40 p-5"
          style={{ backdropFilter: "blur(10px)" }}
        >
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
            style={{ background: "oklch(0.68 0.22 270 / 0.12)", border: "1px solid oklch(0.68 0.22 270 / 0.25)" }}
            aria-hidden="true"
          >
            <span className="text-lg">🚀</span>
          </div>
          <div>
            <h3 className="mb-1 text-sm font-semibold text-foreground">Continuous Self-Development</h3>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Beyond formal education, I continuously expand my skills through real projects, online learning, and hands-on experimentation — currently deepening knowledge in Deep Learning, Kubernetes, and DevOps workflows.
            </p>
          </div>
        </motion.div>

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fiu}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="mt-8 max-w-4xl"
          aria-labelledby="education-certificates-title"
        >
          <div className="mb-4 flex items-center gap-3">
            <Award className="h-5 w-5" style={{ color: "oklch(0.70 0.18 195)" }} aria-hidden="true" />
            <h3 id="education-certificates-title" className="text-lg font-bold text-foreground" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Certificates &amp; Portfolio Evidence
            </h3>
          </div>
          <p className="mb-4 text-sm text-muted-foreground">
            Professional learning achievements and technical development credentials from my software development journey.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {EDUCATION_CERTIFICATES.map((certificate) => (
              <CertificateCard key={certificate.id} certificate={certificate} />
            ))}
          </div>
        </motion.section>
      </div>
    </section>
  );
}

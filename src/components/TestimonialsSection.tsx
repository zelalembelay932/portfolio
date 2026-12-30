import { m as motion } from "framer-motion";
import { CheckCircle2, ExternalLink, MessageSquareQuote, Quote, Star } from "lucide-react";
import { TESTIMONIALS, type Testimonial } from "@/lib/data";

const fiu = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0 } };

const PLATFORM_COLORS: Record<Testimonial["platform"], string> = {
  Upwork: "oklch(0.68 0.20 160)",
  LinkedIn: "oklch(0.68 0.18 230)",
  "Direct Client": "oklch(0.70 0.18 195)",
};

function isValidRating(rating: number | undefined): rating is number {
  return typeof rating === "number" && Number.isFinite(rating) && rating >= 1 && rating <= 5;
}

function isLocalTestimonialScreenshot(value: string | undefined): value is string {
  return Boolean(
    value &&
      value.startsWith("/images/testimonials/") &&
      !value.includes("..") &&
      !value.includes("\\"),
  );
}

function isSafeExternalUrl(value: string | undefined): value is string {
  if (!value) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

function TestimonialCard({ testimonial, index }: { testimonial: Testimonial; index: number }) {
  const platformColor = PLATFORM_COLORS[testimonial.platform];
  const rating = testimonial.rating;

  return (
    <motion.article
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={fiu}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -3 }}
      className="relative overflow-hidden rounded-2xl border border-border/50 bg-card/50 p-6 transition-all duration-300 hover:border-primary/30"
      style={{ backdropFilter: "blur(10px)" }}
    >
      <Quote className="mb-4 h-7 w-7 text-primary/50" aria-hidden="true" />
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span
          className="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium"
          style={{ background: `${platformColor}18`, color: platformColor }}
        >
          {testimonial.platform}
        </span>
        {isValidRating(rating) && (
          <span
            className="inline-flex items-center gap-1"
            role="img"
            aria-label={`${rating} out of 5 stars`}
          >
            {Array.from({ length: 5 }, (_, starIndex) => (
              <Star
                key={starIndex}
                className={`h-4 w-4 ${starIndex < rating ? "fill-current text-amber-400" : "text-muted-foreground/40"}`}
                aria-hidden="true"
              />
            ))}
          </span>
        )}
      </div>

      <p className="mb-6 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
        “{testimonial.review}”
      </p>

      {isLocalTestimonialScreenshot(testimonial.screenshot) && (
        <a
          href={testimonial.screenshot}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open original feedback screenshot from ${testimonial.clientName}`}
          className="mb-5 block overflow-hidden rounded-xl border border-border/50 bg-background/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <img
            src={testimonial.screenshot}
            alt={`Screenshot of ${testimonial.platform} feedback from ${testimonial.clientName}`}
            width={testimonial.platform === "LinkedIn" ? 520 : 975}
            height={testimonial.platform === "LinkedIn" ? 478 : 763}
            loading="lazy"
            decoding="async"
            className="max-h-72 w-full object-contain"
          />
        </a>
      )}

      <div className="flex flex-wrap items-end justify-between gap-4 border-t border-border/40 pt-4">
        <div className="min-w-0">
          <p className="font-semibold text-foreground">{testimonial.clientName}</p>
          {(testimonial.role || testimonial.company) && (
            <p className="mt-0.5 text-xs text-muted-foreground">
              {[testimonial.role, testimonial.company].filter(Boolean).join(" · ")}
            </p>
          )}
          <p className="mt-1 text-xs text-primary">{testimonial.project}</p>
          {testimonial.projectStatus && (
            <p className="mt-1 flex items-center gap-1 text-xs text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              {testimonial.projectStatus}
            </p>
          )}
          {testimonial.date && (
            <time className="mt-1 block text-xs text-muted-foreground">{testimonial.date}</time>
          )}
        </div>
        {isSafeExternalUrl(testimonial.sourceUrl) && (
          <a
            href={testimonial.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-xs font-semibold text-primary transition-colors hover:text-primary/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            View Original Feedback
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </motion.article>
  );
}

export function TestimonialsSection() {
  return (
    <section
      aria-labelledby="testimonials-title"
      className="relative overflow-hidden bg-background py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute left-1/4 top-1/4 h-[500px] w-[500px] rounded-full bg-primary/3 blur-[130px]" />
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
          <span className="font-mono text-sm font-medium uppercase tracking-wider text-primary">
            1. Testimonials
          </span>
        </motion.div>

        <motion.h2
          id="testimonials-title"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fiu}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-4 text-3xl font-bold sm:text-4xl lg:text-5xl"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          What Clients Say
        </motion.h2>
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fiu}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mb-3 text-lg font-medium text-foreground"
        >
          Trusted by clients. Focused on delivering results.
        </motion.p>
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fiu}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-12 max-w-3xl text-muted-foreground"
        >
          Building strong working relationships through reliable communication, quality development, and a commitment to delivering solutions that meet client expectations.
        </motion.p>

        {TESTIMONIALS.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {TESTIMONIALS.map((testimonial, index) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
            ))}
          </div>
        ) : (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fiu}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mx-auto flex max-w-3xl flex-col items-center rounded-2xl border border-border/50 bg-card/40 px-6 py-10 text-center sm:px-10"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-primary/25 bg-primary/10">
              <MessageSquareQuote className="h-6 w-6 text-primary" aria-hidden="true" />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-foreground">Client feedback coming soon</h3>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
              I’m gathering permission to share genuine client feedback. Testimonials will appear here once their authors and original sources are approved.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}

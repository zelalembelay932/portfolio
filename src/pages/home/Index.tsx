import { lazy } from "react";
import { domAnimation, LazyMotion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { DeferredSection } from "@/components/DeferredSection";
// import { BlogSection } from "@/components/BlogSection";
import { Footer } from "@/components/Footer";

const AboutSection = lazy(() =>
  import("@/components/AboutSection").then((module) => ({
    default: module.AboutSection,
  })),
);
const SkillsSection = lazy(() =>
  import("@/components/SkillsSection").then((module) => ({
    default: module.SkillsSection,
  })),
);
const ProjectsSection = lazy(() =>
  import("@/components/ProjectsSection").then((module) => ({
    default: module.ProjectsSection,
  })),
);
const ServicesSection = lazy(() =>
  import("@/components/ServicesSection").then((module) => ({
    default: module.ServicesSection,
  })),
);
const EducationSection = lazy(() =>
  import("@/components/EducationSection").then((module) => ({
    default: module.EducationSection,
  })),
);
const TrustSection = lazy(() =>
  import("@/components/TrustSection").then((module) => ({
    default: module.TrustSection,
  })),
);
const TestimonialsSection = lazy(() =>
  import("@/components/TestimonialsSection").then((module) => ({
    default: module.TestimonialsSection,
  })),
);
const ContactSection = lazy(() =>
  import("@/components/ContactSection").then((module) => ({
    default: module.ContactSection,
  })),
);

const DEFERRED_SECTIONS = [
  { id: "about", label: "About", component: AboutSection },
  { id: "skills", label: "Skills", component: SkillsSection },
  { id: "projects", label: "Projects", component: ProjectsSection },
  { id: "services", label: "Services", component: ServicesSection },
  { id: "education", label: "Education", component: EducationSection },
  { id: "trust", label: "Trust", component: TrustSection },
  { id: "testimonials", label: "Testimonials", component: TestimonialsSection },
  { id: "contact", label: "Contact", component: ContactSection },
] as const;

export default function Index() {
  return (
    <LazyMotion features={domAnimation}>
      <div className="min-h-screen bg-background text-foreground">
        <Navigation />
        <main>
          <HeroSection />
          {DEFERRED_SECTIONS.map(({ id, label, component }) => (
            <DeferredSection
              key={id}
              id={id}
              label={label}
              component={component}
            />
          ))}
        </main>
        <Footer />
      </div>
    </LazyMotion>
  );
}

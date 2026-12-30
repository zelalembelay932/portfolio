import {
  Component,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type ErrorInfo,
  type LazyExoticComponent,
  type ReactNode,
} from "react";

type SectionKey =
  | "about"
  | "skills"
  | "projects"
  | "services"
  | "education"
  | "trust"
  | "testimonials"
  | "contact";

const SECTION_LAYOUTS: Record<
  SectionKey,
  { minHeight: string; columns: string; cards: number; background: string }
> = {
  about: {
    minHeight:
      "min-h-[2630px] md:min-h-[1693px] lg:min-h-[1636px] xl:min-h-[1389px]",
    columns: "lg:grid-cols-2",
    cards: 2,
    background: "bg-background",
  },
  skills: {
    minHeight:
      "min-h-[1509px] md:min-h-[1457px] lg:min-h-[1041px] xl:min-h-[1041px]",
    columns: "lg:grid-cols-3",
    cards: 3,
    background: "bg-secondary/20",
  },
  projects: {
    minHeight:
      "min-h-[4072px] md:min-h-[2330px] lg:min-h-[2178px] xl:min-h-[1963px]",
    columns: "sm:grid-cols-2 lg:grid-cols-3",
    cards: 6,
    background: "bg-background",
  },
  services: {
    minHeight:
      "min-h-[3001px] md:min-h-[1872px] lg:min-h-[1499px] xl:min-h-[1365px]",
    columns: "sm:grid-cols-2 lg:grid-cols-3",
    cards: 5,
    background: "bg-secondary/20",
  },
  education: {
    minHeight:
      "min-h-[3168px] md:min-h-[2210px] lg:min-h-[1953px] xl:min-h-[1863px]",
    columns: "lg:grid-cols-2",
    cards: 4,
    background: "bg-background",
  },
  trust: {
    minHeight:
      "min-h-[1497px] md:min-h-[1024px] lg:min-h-[862px] xl:min-h-[826px]",
    columns: "sm:grid-cols-2 lg:grid-cols-4",
    cards: 4,
    background: "bg-secondary/20",
  },
  testimonials: {
    minHeight:
      "min-h-[1707px] md:min-h-[1078px] lg:min-h-[1130px] xl:min-h-[1153px]",
    columns: "lg:grid-cols-3",
    cards: 3,
    background: "bg-background",
  },
  contact: {
    minHeight:
      "min-h-[1549px] md:min-h-[1416px] lg:min-h-[970px] xl:min-h-[970px]",
    columns: "lg:grid-cols-2",
    cards: 2,
    background: "bg-secondary/20",
  },
};

function SectionSkeleton({ section, label }: { section: SectionKey; label: string }) {
  const layout = SECTION_LAYOUTS[section];

  return (
    <>
      <span className="sr-only" role="status">
        Loading {label} section
      </span>
      <div
        aria-hidden="true"
        className={`w-full py-24 lg:py-32 ${layout.minHeight} ${layout.background}`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-5 h-4 w-28 animate-pulse rounded bg-muted/40 motion-reduce:animate-none" />
          <div className="mb-4 h-10 w-64 max-w-full animate-pulse rounded bg-muted/40 motion-reduce:animate-none" />
          <div className="mb-12 h-4 w-80 max-w-full animate-pulse rounded bg-muted/30 motion-reduce:animate-none" />
          <div className={`grid gap-5 ${layout.columns}`}>
            {Array.from({ length: layout.cards }, (_, index) => (
              <div
                key={index}
                className={`animate-pulse rounded-2xl border border-border/40 bg-card/30 motion-reduce:animate-none ${
                  index % 3 === 0 ? "h-56" : "h-48"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

class SectionErrorBoundary extends Component<
  { label: string; onError: () => void; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(`Failed to load the ${this.props.label} section`, error, info);
    this.props.onError();
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          className="flex min-h-[20rem] flex-col items-center justify-center gap-4 px-6 py-24 text-center"
          role="alert"
        >
          <h2 className="text-xl font-semibold text-foreground">
            {this.props.label} could not be loaded
          </h2>
          <p className="max-w-md text-sm text-muted-foreground">
            Check your connection, then reload the page to try again.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-lg border border-primary/40 px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Reload page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

function SectionMount({
  onMount,
  children,
}: {
  onMount: () => void;
  children: ReactNode;
}) {
  useEffect(() => {
    onMount();
  }, [onMount]);

  return children;
}

export function DeferredSection({
  id,
  label,
  component: Section,
}: {
  id: SectionKey;
  label: string;
  component: LazyExoticComponent<ComponentType>;
}) {
  const anchorRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [hasError, setHasError] = useState(false);
  const markMounted = useCallback(() => setIsMounted(true), []);
  const markFailed = useCallback(() => setHasError(true), []);
  const layout = SECTION_LAYOUTS[id];

  useEffect(() => {
    const anchor = anchorRef.current;
    if (!anchor) return;

    if (!("IntersectionObserver" in window)) {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "900px 0px" },
    );

    observer.observe(anchor);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      id={id}
      ref={anchorRef}
      className={`scroll-mt-20 lg:scroll-mt-24 ${
        hasError ? "min-h-[20rem]" : layout.minHeight
      } ${layout.background}`}
      aria-busy={!isMounted && !hasError}
    >
      {shouldLoad ? (
        <SectionErrorBoundary label={label} onError={markFailed}>
          <Suspense fallback={<SectionSkeleton section={id} label={label} />}>
            <SectionMount onMount={markMounted}>
              <Section />
            </SectionMount>
          </Suspense>
        </SectionErrorBoundary>
      ) : (
        <SectionSkeleton section={id} label={label} />
      )}
    </div>
  );
}

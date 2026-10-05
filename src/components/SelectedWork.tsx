import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { SectionHeader } from "@/components/SectionHeader";
import socFrameworkDiagram from "@/assets/soc-framework-architecture.webp";
import siemDiagram from "@/assets/siem-architecture.webp";
import zabbixDiagram from "@/assets/zabbix-network-architecture.webp";

const EASE = [0.22, 1, 0.36, 1] as const;

const projects = [
  {
    title: "Unified SOC Framework",
    subtitle: "Security Operations Center",
    image: socFrameworkDiagram,
    imageAlt: "Unified SOC framework architecture diagram",
    link: "/projects",
  },
  {
    title: "Multi-Layer Security",
    subtitle: "SIEM Integration",
    image: siemDiagram,
    imageAlt: "Multi-layer SIEM integration architecture diagram",
    link: "/projects",
  },
  {
    title: "Secure Network Monitoring",
    subtitle: "Zabbix + Sophos + Cisco",
    image: zabbixDiagram,
    imageAlt: "Secure network monitoring architecture diagram",
    link: "/projects",
  },
];

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const rowVariants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export const SelectedWork = () => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [finePointer, setFinePointer] = useState(false);

  // Cursor position lives in motion values (no React re-render per frame);
  // only WHICH row is hovered is state, and that changes on row enter, not per move.
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 400, damping: 42, mass: 0.7 });
  const springY = useSpring(y, { stiffness: 400, damping: 42, mass: 0.7 });
  const tilt = useSpring(
    useTransform(useVelocity(springX), [-1600, 1600], [-4, 4], { clamp: true }),
    { stiffness: 260, damping: 30 }
  );

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  };

  return (
    <section id="my-work" className="py-24 sm:py-32 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <SectionHeader
          kicker="selected work"
          title={
            <>
              recent <span className="font-serif italic font-normal">projects</span>
              <span className="text-accent">.</span>
            </>
          }
          actionLabel="Full archive"
          actionTo="/projects"
        />

        <div
          ref={wrapRef}
          className="relative"
          onPointerMove={finePointer ? handleMove : undefined}
          onPointerLeave={() => setActive(null)}
        >
          <motion.ul
            variants={listVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
          >
            {projects.map((project, index) => (
              <motion.li
                key={project.title}
                variants={rowVariants}
                className="border-t border-foreground/10 last:border-b"
              >
                <Link
                  to={project.link}
                  aria-label={`View ${project.title}`}
                  className="group flex items-center gap-4 py-5 transition-colors duration-300 hover:bg-accent/[0.03] sm:gap-6 sm:py-6"
                  onPointerEnter={finePointer ? () => setActive(index) : undefined}
                >
                  {/* Mobile thumbnail: carries the visual on touch devices */}
                  <img
                    src={project.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-16 w-24 shrink-0 rounded-lg border border-foreground/10 bg-white object-contain p-1.5 lg:hidden"
                  />
                  <p className="hidden w-56 shrink-0 text-[0.68rem] font-mono uppercase tracking-[0.24em] text-muted-foreground transition-colors duration-300 group-hover:text-accent lg:block">
                    {project.subtitle}
                  </p>
                  <h3 className="flex-1 font-display text-2xl font-medium tracking-tight text-foreground transition-transform duration-300 ease-out group-hover:translate-x-1.5 sm:text-3xl lg:text-4xl">
                    {project.title}
                  </h3>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-foreground/15 text-muted-foreground transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground sm:h-11 sm:w-11">
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={1.5}
                    />
                  </span>
                </Link>
              </motion.li>
            ))}
          </motion.ul>

          {/* Cursor-following preview, desktop pointers only */}
          {finePointer && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 z-20 hidden lg:block"
              style={{ x: springX, y: springY }}
            >
              <div className="-translate-x-1/2 -translate-y-1/2">
                <motion.div
                  className="relative aspect-[4/3] w-[19rem] overflow-hidden rounded-xl border border-foreground/10 bg-white shadow-card"
                  initial={false}
                  animate={
                    active !== null ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.82 }
                  }
                  transition={{ type: "spring", stiffness: 320, damping: 26 }}
                  style={{ rotate: tilt }}
                >
                  {projects.map((project, index) => (
                    <img
                      key={project.title}
                      src={project.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className={`absolute inset-0 h-full w-full object-contain p-4 transition-opacity duration-200 ${
                        active === index ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  ))}
                </motion.div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

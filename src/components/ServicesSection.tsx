import { useRef, type ReactNode } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { FileText, Building2, Briefcase, TrendingUp, Shield, Users } from 'lucide-react';

/**
 * Services Section - Premium stacked card scroll experience
 * Sticky section with scroll-driven 3D card transitions
 */

interface Service {
  id: number;
  icon: ReactNode;
  title: string;
  description: string;
}

interface ServiceStackCardProps {
  service: Service;
  index: number;
  totalCards: number;
  scrollProgress: MotionValue<number>;
}

const services: Service[] = [
  {
    id: 1,
    icon: <FileText size={32} />,
    title: 'Tax & ITR Filing',
    description: 'Expert income tax return filing with complete compliance and maximum deductions.',
  },
  {
    id: 2,
    icon: <Building2 size={32} />,
    title: 'MSME Registration',
    description: 'Seamless business registration and compliance setup for small enterprises.',
  },
  {
    id: 3,
    icon: <Briefcase size={32} />,
    title: 'GST & Compliance',
    description: 'Complete GST registration, returns, and ongoing compliance management.',
  },
  {
    id: 4,
    icon: <TrendingUp size={32} />,
    title: 'Business Advisory',
    description: 'Strategic guidance for growth, expansion, and financial optimization.',
  },
  {
    id: 5,
    icon: <Shield size={32} />,
    title: 'Financial Planning',
    description: 'Comprehensive financial strategies tailored to your business goals.',
  },
  {
    id: 6,
    icon: <Users size={32} />,
    title: 'Compliance Management',
    description: 'End-to-end regulatory compliance and documentation support.',
  },
];

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);
const easeOutCubic = (value: number) => 1 - Math.pow(1 - value, 3);

function ReducedMotionServices() {
  return (
    <section id="services" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <ServicesHeader />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="bg-white rounded-xl p-8 shadow-sm border border-border group"
            >
              <ServiceCardContent service={service} />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesHeader() {
  return (
    <motion.div
      className="text-center lg:text-left mb-10 lg:mb-0"
      initial={{ opacity: 0, y: -20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="inline-flex items-center gap-2 mb-4">
        <div className="w-2 h-2 bg-accent rounded-full" />
        <span className="text-sm font-semibold text-accent uppercase tracking-wide">
          Our Services
        </span>
      </div>
      <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-4">
        Best Solutions For Your Business
      </h2>
      <p className="text-lg text-foreground/70 max-w-2xl mx-auto lg:mx-0">
        Comprehensive consulting services designed to simplify compliance and accelerate your business growth.
      </p>
    </motion.div>
  );
}

function ServiceCardContent({ service }: { service: Service }) {
  return (
    <>
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/10 bg-gradient-to-br from-primary/12 via-primary/8 to-accent/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_12px_28px_rgba(10,37,64,0.08)] transition-all duration-300 group-hover:border-accent/20 group-hover:from-accent/15 group-hover:to-primary/10">
        <div className="text-primary transition-colors duration-300 group-hover:text-accent">
          {service.icon}
        </div>
      </div>

      <div className="flex items-start justify-between gap-5">
        <h3 className="mb-2 text-2xl font-bold tracking-tight text-primary">
          {service.title}
        </h3>
        <span className="rounded-full bg-primary/5 px-2.5 py-1 text-xs font-bold text-primary/35">
          {String(service.id).padStart(2, '0')}
        </span>
      </div>

      <p className="mb-5 max-w-md text-[15px] leading-7 text-foreground/72">
        {service.description}
      </p>

      <motion.button
        className="flex items-center gap-2 text-sm font-bold text-accent transition-all hover:gap-3"
        whileHover={{ x: 4 }}
      >
        Learn More →
      </motion.button>
    </>
  );
}

function ServiceStackCard({ service, index, totalCards, scrollProgress }: ServiceStackCardProps) {
  const stackPosition = useTransform(scrollProgress, (value) => value * (totalCards - 1));
  const cardProgress = useTransform(stackPosition, (position) => position - index);

  const x = useTransform(cardProgress, (progress) => {
    const depth = clamp(Math.abs(progress), 0, 2.5);
    const direction = index % 2 === 0 ? 1 : -1;
    const orbit = Math.sin((progress + index * 0.32) * Math.PI) * 4;

    return progress < 0
      ? direction * easeOutCubic(clamp(depth / 2.5, 0, 1)) * 12 + orbit
      : direction * clamp(depth, 0, 1.4) * 8 + orbit * 0.45;
  });

  const y = useTransform(cardProgress, (progress) => {
    if (progress < 0) {
      const depth = clamp(Math.abs(progress), 0, 3);
      const stackedOffset = easeOutCubic(clamp(depth / 3, 0, 1)) * 54;
      const breathingRoom = Math.min(depth, 1) * 5;

      return stackedOffset + breathingRoom;
    }

    const exitProgress = clamp(progress, 0, 1.35);
    const exitLift = easeOutCubic(clamp(exitProgress / 1.35, 0, 1)) * -74;

    return exitLift;
  });

  const scale = useTransform(cardProgress, (progress) => {
    if (progress < 0) {
      const depth = clamp(Math.abs(progress), 0, 3);

      return 1 - easeOutCubic(clamp(depth / 3, 0, 1)) * 0.16;
    }

    return 1 - easeOutCubic(clamp(progress / 1.4, 0, 1)) * 0.09;
  });

  const opacity = useTransform(cardProgress, (progress) => {
    if (progress < 0) {
      const depth = clamp(Math.abs(progress), 0, 3);

      return clamp(1 - depth * 0.22, 0.34, 1);
    }

    return clamp(1 - progress * 0.95, 0, 1);
  });

  const filter = useTransform(cardProgress, (progress) => {
    const depth = Math.abs(progress);
    const brightness = 1 - clamp(depth, 0, 2.4) * 0.055;
    const saturate = 1 - clamp(depth, 0, 2) * 0.08;

    return `brightness(${brightness}) saturate(${saturate})`;
  });

  const zIndex = useTransform(cardProgress, (progress) => 100 - Math.abs(progress) * 20 - (progress > 0 ? 6 : 0));
  const borderColor = useTransform(cardProgress, (progress) => {
    const focus = 1 - clamp(Math.abs(progress), 0, 1);
    const alpha = 0.14 + focus * 0.16;

    return `rgba(10, 37, 64, ${alpha})`;
  });
  const highlightOpacity = useTransform(cardProgress, (progress) => {
    const focus = 1 - clamp(Math.abs(progress), 0, 1);

    return 0.12 + focus * 0.88;
  });
  const surfaceOpacity = useTransform(cardProgress, (progress) => {
    const focus = 1 - clamp(Math.abs(progress), 0, 1);

    return 0.62 + focus * 0.38;
  });
  const boxShadow = useTransform(cardProgress, (progress) => {
    const focus = 1 - clamp(Math.abs(progress), 0, 1);
    const blur = 18 + focus * 58;
    const spread = -10 + focus * 8;
    const alpha = 0.08 + focus * 0.16;

    return `0 ${10 + focus * 24}px ${blur}px ${spread}px rgba(10, 37, 64, ${alpha})`;
  });

  return (
    <motion.article
      style={{
        x,
        y,
        scale,
        opacity,
        filter,
        zIndex,
      }}
        className="absolute inset-x-0 top-0 mx-auto h-[250px] max-w-lg [transform-style:preserve-3d] will-change-transform sm:h-[270px] lg:h-[285px]"
    >
      <motion.div
        style={{ boxShadow, borderColor }}
        whileHover={{
          y: -6,
          scale: 1.012,
          transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
        }}
        className="group relative h-full overflow-hidden rounded-2xl border bg-white p-6 sm:p-7 transition-colors duration-300"
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-white via-white to-secondary/35"
          style={{ opacity: surfaceOpacity }}
        />
        <motion.div
          className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white via-white/80 to-transparent"
          style={{ opacity: highlightOpacity }}
        />
        <motion.div
          className="absolute -right-14 -top-16 h-36 w-36 rounded-full bg-accent/12 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
          style={{ opacity: highlightOpacity }}
        />
        <div className="absolute -bottom-20 left-10 h-32 w-32 rounded-full bg-primary/8 blur-3xl opacity-20" />

        <div className="relative flex h-full flex-col justify-between">
          <ServiceCardContent service={service} />
        </div>
      </motion.div>
    </motion.article>
  );
}

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 92,
    damping: 28,
    mass: 0.52,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) {
    return <ReducedMotionServices />;
  }

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative bg-secondary/30"
      style={{ height: `calc(100vh + ${(services.length - 1) * 54}vh)` }}
    >
      <div className="sticky top-0 flex min-h-screen items-center overflow-hidden py-16">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <ServicesHeader />

              <div className="mt-8 hidden max-w-sm lg:block">
                <div className="h-1.5 overflow-hidden rounded-full bg-primary/10">
                  <motion.div
                    className="h-full origin-left rounded-full bg-accent"
                    style={{ scaleX: smoothProgress }}
                  />
                </div>
                <p className="mt-4 text-sm text-foreground/60">
                  Scroll to explore each service in a focused stacked view.
                </p>
              </div>
            </div>

            <div className="relative h-[320px] [perspective:1500px] sm:h-[350px] lg:h-[380px]">
              {services.map((service, index) => (
                <ServiceStackCard
                  key={service.id}
                  service={service}
                  index={index}
                  totalCards={services.length}
                  scrollProgress={smoothProgress}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

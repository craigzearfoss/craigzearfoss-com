import { Helmet } from '@dr.pogodin/react-helmet';
import { about } from 'virtual:content';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { BookOpen, Cloud, Code2, Cpu, ArrowRight, FileText, Mail } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  BookOpen,
  Cloud,
  Code2,
  Cpu,
};

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About — Craig Zearfoss</title>
        <meta
          name="description"
          content="Full-stack software developer with 20+ years of experience. Learn about Craig Zearfoss's background, approach, and interests."
        />
      </Helmet>

      <main className="max-w-5xl mx-auto px-6 py-16">

        {/* ── Hero: photo + intro ───────────────────────────────── */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' as const }}
          className="flex flex-col md:flex-row gap-10 md:gap-14 items-start mb-16"
        >
          {/* Headshot */}
          <div className="shrink-0 mx-auto md:mx-0">
            <div className="relative w-44 h-44 md:w-52 md:h-52 rounded-2xl overflow-hidden border-2 border-border shadow-xl">
              <img
                src="/airo-assets/images/pages/about/headshot"
                alt="Craig Zearfoss"
                width={208}
                height={208}
                loading="eager"
                fetchPriority="high"
                className="w-full h-full object-cover"
              />
              {/* Subtle amber corner accent */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary/70" />
            </div>
          </div>

          {/* Text */}
          <div className="flex-1 min-w-0">
            <p className="font-mono text-xs text-primary mb-2 uppercase tracking-widest">{about.hero.eyebrow}</p>
            <h1 className="text-4xl font-bold text-foreground mb-1">{about.hero.title}</h1>
            <p className="text-lg text-primary font-medium mb-5">{about.hero.subtitle}</p>
            <p className="text-muted-foreground leading-relaxed mb-4">{about.bio.intro}</p>
            <p className="text-muted-foreground leading-relaxed">{about.bio.background}</p>
          </div>
        </motion.section>

        {/* ── Stats row ─────────────────────────────────────────── */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1, ease: 'easeOut' as const }}
          className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border rounded-xl overflow-hidden mb-16 border border-border"
          aria-label="Career highlights"
        >
          {about.facts.map((fact) => (
            <div key={fact.id} className="bg-card px-6 py-6 text-center">
              <p className="text-3xl font-bold text-primary mb-1">{fact.value}</p>
              <p className="text-xs text-muted-foreground font-mono uppercase tracking-wide">{fact.label}</p>
            </div>
          ))}
        </motion.section>

        {/* ── Approach ──────────────────────────────────────────── */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15, ease: 'easeOut' as const }}
          className="mb-16"
        >
          <p className="font-mono text-xs text-primary mb-2 uppercase tracking-widest">// how i work</p>
          <h2 className="text-2xl font-bold text-foreground mb-4">My Approach</h2>
          <p className="text-muted-foreground leading-relaxed max-w-3xl">{about.bio.approach}</p>
        </motion.section>

        {/* ── Beyond the code ───────────────────────────────────── */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2, ease: 'easeOut' as const }}
          className="mb-16"
        >
          <p className="font-mono text-xs text-primary mb-2 uppercase tracking-widest">{about.personal.label}</p>
          <h2 className="text-2xl font-bold text-foreground mb-3">{about.personal.title}</h2>
          <p className="text-muted-foreground leading-relaxed mb-8 max-w-3xl">{about.personal.description}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {about.personal.interests.map((interest) => {
              const Icon = iconMap[interest.icon] ?? Code2;
              return (
                <div
                  key={interest.id}
                  className="flex items-start gap-4 rounded-lg border border-border bg-card p-5 hover:border-primary/40 transition-colors"
                >
                  <div className="shrink-0 w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon size={17} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm mb-0.5">{interest.label}</p>
                    <p className="text-xs text-muted-foreground">{interest.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.section>

        {/* ── CTA row ───────────────────────────────────────────── */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.25, ease: 'easeOut' as const }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link
            to="/resume"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-background font-semibold text-sm hover:bg-primary/90 transition-colors"
          >
            <FileText size={15} />
            {about.cta.resumeLabel}
            <ArrowRight size={14} />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-border text-foreground font-semibold text-sm hover:border-primary/50 hover:text-primary transition-colors"
          >
            <Mail size={15} />
            {about.cta.contactLabel}
          </Link>
        </motion.section>

      </main>
    </>
  );
}

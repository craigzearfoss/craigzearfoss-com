import { Helmet } from '@dr.pogodin/react-helmet';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { home } from 'virtual:content';

// ── Blinking cursor ───────────────────────────────────────────────────────────
function BlinkingCursor() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const id = setInterval(() => setVisible((v) => !v), 530);
    return () => clearInterval(id);
  }, []);
  return (
    <span
      className="inline-block w-[2px] h-[1em] bg-primary align-middle ml-0.5"
      style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.1s' }}
      aria-hidden="true"
    />
  );
}

// ── Fade-up wrapper ───────────────────────────────────────────────────────────
function FadeUp({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' as const }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ── Dot-grid background ───────────────────────────────────────────────────────
function DotGrid() {
  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage: 'radial-gradient(circle, hsl(var(--border)) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
        maskImage:
          'radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)',
        opacity: 0.35,
      }}
      aria-hidden="true"
    />
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>Craig Zearfoss — Full-Stack Developer</title>
        <meta
          name="description"
          content="Craig Zearfoss is a full-stack software developer specializing in building scalable web applications, APIs, and developer tooling."
        />
        <meta property="og:title" content="Craig Zearfoss — Full-Stack Developer" />
        <meta
          property="og:description"
          content="Full-stack developer building scalable web applications, APIs, and developer tooling."
        />
        <meta property="og:type" content="website" />
      </Helmet>

      <main>
        {/* ── Hero ─────────────────────────────────────────────────────────── */}
        <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-background">
          <DotGrid />
          <div
            className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/40 to-transparent"
            aria-hidden="true"
          />

          <div className="relative max-w-6xl mx-auto px-6 py-7 w-full">
            <div className="max-w-3xl">
              {/* Open to Work badge — hidden; remove the 'hidden' class to re-enable */}
              <motion.p
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, ease: 'easeOut' as const }}
                className="hidden text-sm text-primary mb-6 flex items-center gap-2 font-medium"
              >
                <span aria-hidden="true">//</span>{' '}
                <span>{home.hero.availability}</span>
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' as const }}
                className="text-5xl md:text-7xl font-bold text-foreground leading-none tracking-tight mb-6"
              >
                Craig
                <br />
                <span className="text-primary">Zearfoss</span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' as const }}
                className="text-lg md:text-xl text-muted-foreground mb-8 flex items-center gap-1"
              >
                <span>{home.hero.tagline}</span>
                <BlinkingCursor />
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' as const }}
                className="text-base md:text-lg text-muted-foreground leading-relaxed mb-10 max-w-xl"
              >
                {home.hero.description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4, ease: 'easeOut' as const }}
                className="flex flex-wrap gap-4"
              >
                <Link
                  to="/projects"
                  className="text-sm px-6 py-3 rounded bg-primary text-background font-semibold hover:bg-primary/90 transition-colors duration-200"
                >
                  {home.hero.ctaPrimary}
                </Link>
                <a
                  href="https://www.dropbox.com/scl/fi/vx4wo62e9conwn0y60msv/craigzearfoss-full-stack-developer-resume.pdf?rlkey=luowbarnv3yaqw891vtlum14n&st=8tyg9ooy&dl=0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm px-6 py-3 rounded border border-border text-foreground hover:border-primary hover:text-primary transition-colors duration-200"
                >
                  {home.hero.ctaSecondary}
                </a>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── Skills ───────────────────────────────────────────────────────── */}
        <section className="py-7 bg-muted/30 border-y border-border">
          <div className="max-w-6xl mx-auto px-6">
            <FadeUp>
              <div className="mb-3">
                <p className="font-mono text-xs text-primary mb-2 tracking-widest uppercase">
                  {home.skills.label}
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
                  {home.skills.title}
                </h2>
                <div className="mt-3 h-px w-12 bg-primary" />
              </div>
            </FadeUp>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {home.skills.categories.map((cat, i) => (
                <FadeUp key={cat.id} delay={i * 0.08}>
                  <div>
                    <p className="font-mono text-xs text-primary mb-4 uppercase tracking-widest">
                      {cat.name}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {cat.items.map((skill) => (
                        <span
                          key={skill}
                          className="font-mono text-xs px-3 py-1.5 rounded border border-border bg-card text-muted-foreground hover:border-primary hover:text-primary transition-colors duration-200 cursor-default"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* ── Featured Projects ─────────────────────────────────────────────── */}
        <section className="py-7 bg-background">
          <div className="max-w-6xl mx-auto px-6">
            <FadeUp>
              <div className="mb-3">
                <p className="font-mono text-xs text-primary mb-2 tracking-widest uppercase">
                  {home.projects.label}
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
                  {home.projects.title}
                </h2>
                <div className="mt-3 h-px w-12 bg-primary" />
              </div>
            </FadeUp>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {home.projects.items.map((project, i) => (
                <FadeUp key={project.id} delay={i * 0.1}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2, ease: 'easeOut' as const }}
                    className="group relative bg-card border border-border rounded-lg p-6 flex flex-col gap-4 hover:border-primary/50 transition-colors duration-200 h-full"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <span
                        className="font-mono text-primary text-lg opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-xs px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      to="/projects"
                      className="absolute inset-0 rounded-lg"
                      aria-label={`View ${project.title} project`}
                    />
                  </motion.div>
                </FadeUp>
              ))}
            </div>

            <FadeUp delay={0.3} className="mt-3 text-center">
              <Link
                to="/projects"
                className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-2"
              >
                <span>{home.projects.viewAll}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </FadeUp>
          </div>
        </section>

        {/* ── CTA strip ────────────────────────────────────────────────────── */}
        {/*}
        <section className="py-6 bg-card border-t border-border">
          <div className="max-w-6xl mx-auto px-6">
            <FadeUp>
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                <div>
                  <p className="font-mono text-xs text-primary mb-3 uppercase tracking-widest">
                    {home.cta.label}
                  </p>
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                    {home.cta.title}
                  </h2>
                  <p className="mt-3 text-muted-foreground max-w-md">{home.cta.description}</p>
                </div>
                <Link
                  to="/contact"
                  className="text-sm px-8 py-4 rounded bg-primary text-background font-semibold hover:bg-primary/90 transition-colors duration-200 whitespace-nowrap shrink-0"
                >
                  {home.cta.button}
                </Link>
              </div>
            </FadeUp>
          </div>
        </section>
        */}
      </main>
    </>
  );
}

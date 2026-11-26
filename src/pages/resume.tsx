import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { resume } from 'virtual:content';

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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay, ease: 'easeOut' as const }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function ResumePage() {
  return (
    <>
      <Helmet>
        <title>Resume — Craig Zearfoss</title>
        <meta
          name="description"
          content="Craig Zearfoss's work history, education, certifications, and skills."
        />
      </Helmet>

      <main className="max-w-4xl mx-auto px-6 py-16">

        {/* ── Header ──────────────────────────────────────────────────────── */}
        <FadeUp>
          <div className="mb-12 pb-10 border-b border-border">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <div>
                <h1 className="text-5xl font-bold text-foreground leading-none mb-2">
                  {resume.header.name}
                </h1>
                <p className="font-mono text-lg text-primary">{resume.header.title}</p>
                <p className="font-mono text-sm text-muted-foreground mt-1">{resume.header.location}</p>
              </div>

              <div className="flex flex-col gap-1.5 md:items-end">
                <a
                  href={`mailto:${resume.header.email}`}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {resume.header.email}
                </a>
                <a
                  href={`https://${resume.header.github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {resume.header.github}
                </a>
                <a
                  href={`https://${resume.header.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {resume.header.linkedin}
                </a>
              </div>
            </div>

            <div className="mt-6">
              <a
                href={resume.header.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm px-5 py-2.5 rounded border border-border text-foreground hover:border-primary hover:text-primary transition-colors duration-200"
              >
                <span aria-hidden="true">↓</span> Download PDF
              </a>
            </div>
          </div>
        </FadeUp>

        {/* ── Summary ─────────────────────────────────────────────────────── */}
        <FadeUp delay={0.05}>
          <section className="mb-14">
            <div className="mb-6">
              <p className="font-mono text-xs text-primary mb-1 uppercase tracking-widest">
                {resume.summary.label}
              </p>
              <h2 className="text-2xl font-bold text-foreground">{resume.summary.title}</h2>
              <div className="mt-2 h-px bg-border" />
            </div>
            <p className="text-muted-foreground leading-relaxed">{resume.summary.body}</p>
          </section>
        </FadeUp>

        {/* ── Work Experience ──────────────────────────────────────────────── */}
        <FadeUp delay={0.08}>
          <section className="mb-14">
            <div className="mb-6">
              <p className="font-mono text-xs text-primary mb-1 uppercase tracking-widest">
                {resume.experience.label}
              </p>
              <h2 className="text-2xl font-bold text-foreground">{resume.experience.title}</h2>
              <div className="mt-2 h-px bg-border" />
            </div>

            <div className="flex flex-col gap-10">
              {resume.experience.items.map((job, i) => (
                <FadeUp key={job.id} delay={i * 0.06}>
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-3">
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">{job.role}</h3>
                        <p className="font-mono text-sm text-primary">{job.company}</p>
                      </div>
                      <div className="sm:text-right shrink-0">
                        <p className="font-mono text-xs text-muted-foreground">{job.period}</p>
                        <p className="font-mono text-xs text-muted-foreground">{job.location}</p>
                      </div>
                    </div>
                    <ul className="flex flex-col gap-2">
                      {job.bullets.map((bullet) => (
                        <li
                          key={bullet.id}
                          className="flex gap-3 text-sm text-muted-foreground leading-relaxed"
                        >
                          <span className="text-primary mt-0.5 shrink-0" aria-hidden="true">▸</span>
                          <span>{bullet.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </FadeUp>
              ))}
            </div>
          </section>
        </FadeUp>

        {/* ── Education ───────────────────────────────────────────────────── */}
        <FadeUp delay={0.1}>
          <section className="mb-14">
            <div className="mb-6">
              <p className="font-mono text-xs text-primary mb-1 uppercase tracking-widest">
                {resume.education.label}
              </p>
              <h2 className="text-2xl font-bold text-foreground">{resume.education.title}</h2>
              <div className="mt-2 h-px bg-border" />
            </div>

            <div className="flex flex-col gap-6">
              {resume.education.items.map((edu) => (
                <div
                  key={edu.id}
                  className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1"
                >
                  <div>
                    <h3 className="text-base font-semibold text-foreground">{edu.degree}</h3>
                    <p className="font-mono text-sm text-primary">{edu.institution}</p>
                  </div>
                  <div className="sm:text-right shrink-0">
                    <p className="font-mono text-xs text-muted-foreground">{edu.period}</p>
                    <p className="font-mono text-xs text-muted-foreground">{edu.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </FadeUp>

        {/* ── Certifications ──────────────────────────────────────────────── */}
        <FadeUp delay={0.12}>
          <section className="mb-14">
            <div className="mb-6">
              <p className="font-mono text-xs text-primary mb-1 uppercase tracking-widest">
                {resume.certifications.label}
              </p>
              <h2 className="text-2xl font-bold text-foreground">{resume.certifications.title}</h2>
              <div className="mt-2 h-px bg-border" />
            </div>

            <div className="flex flex-col">
              {resume.certifications.items.map((cert) => (
                <div
                  key={cert.id}
                  className="flex items-center justify-between gap-4 py-3 border-b border-border last:border-0"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">{cert.name}</p>
                    <p className="font-mono text-xs text-muted-foreground mt-0.5">{cert.issuer}</p>
                  </div>
                  <span className="font-mono text-xs text-primary shrink-0">{cert.year}</span>
                </div>
              ))}
            </div>
          </section>
        </FadeUp>

        {/* ── Skills ──────────────────────────────────────────────────────── */}
        <FadeUp delay={0.14}>
          <section className="mb-14">
            <div className="mb-6">
              <p className="font-mono text-xs text-primary mb-1 uppercase tracking-widest">
                {resume.skills.label}
              </p>
              <h2 className="text-2xl font-bold text-foreground">{resume.skills.title}</h2>
              <div className="mt-2 h-px bg-border" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {resume.skills.categories.map((cat) => (
                <div key={cat.id}>
                  <p className="font-mono text-xs text-primary mb-3 uppercase tracking-widest">
                    {cat.name}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {cat.items.map((skill) => (
                      <span
                        key={skill}
                        className="font-mono text-xs px-3 py-1.5 rounded border border-border bg-card text-muted-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </FadeUp>

      </main>
    </>
  );
}

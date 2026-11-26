import { Helmet } from '@dr.pogodin/react-helmet';
import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { contact } from 'virtual:content';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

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

export default function ContactPage() {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;

    const formData = new FormData(form);
    if (formData.get('_gotcha')) return;

    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const subject = String(formData.get('subject') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();

    setStatus('sending');
    setErrorMsg('');

    try {
      const res = await fetch('/api/contact/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversation: {
            messages_attributes: [{ body: message || 'New contact form submission' }],
            data: {
              __gd_contact_form_title: 'Contact Craig Zearfoss',
              Subject: subject,
            },
          },
          user: { email, name },
        }),
      });

      const json = await res.json();
      if (json.success) {
        setStatus('success');
        form.reset();
      } else {
        throw new Error(json.error || 'Something went wrong.');
      }
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  }

  return (
    <>
      <Helmet>
        <title>Contact — Craig Zearfoss</title>
        <meta
          name="description"
          content="Get in touch with Craig Zearfoss for project inquiries, collaborations, or job opportunities."
        />
      </Helmet>

      <main className="max-w-6xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left — intro */}
          <FadeUp>
            <div>
              <p className="font-mono text-xs text-primary mb-2 uppercase tracking-widest">
                {contact.label}
              </p>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
                {contact.title}
              </h1>
              <div className="h-px w-12 bg-primary mb-8" />
              <p className="text-muted-foreground leading-relaxed mb-8 text-base">{contact.intro}</p>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-primary text-sm">&gt;</span>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {contact.email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-primary text-sm">&gt;</span>
                  <a
                    href={`https://${contact.github}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {contact.github}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-primary text-sm">&gt;</span>
                  <a
                    href={`https://${contact.linkedin}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {contact.linkedin}
                  </a>
                </div>
              </div>
            </div>
          </FadeUp>

          {/* Right — form */}
          <FadeUp delay={0.15}>
            <form
              onSubmit={handleSubmit}
              className="bg-card border border-border rounded-lg p-8 flex flex-col gap-6"
            >
              {/* Honeypot */}
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                style={{ position: 'absolute', left: '-9999px' }}
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-name"
                    className="font-mono text-xs text-primary uppercase tracking-widest"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder={contact.form.namePlaceholder}
                    className="bg-background border border-border rounded px-4 py-3 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-email"
                    className="font-mono text-xs text-primary uppercase tracking-widest"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder={contact.form.emailPlaceholder}
                    className="bg-background border border-border rounded px-4 py-3 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-subject"
                  className="font-mono text-xs text-primary uppercase tracking-widest"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder={contact.form.subjectPlaceholder}
                  className="bg-background border border-border rounded px-4 py-3 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-message"
                  className="font-mono text-xs text-primary uppercase tracking-widest"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  required
                  placeholder={contact.form.messagePlaceholder}
                  className="bg-background border border-border rounded px-4 py-3 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                />
              </div>

              {status === 'error' && (
                <p
                  role="alert"
                  className="font-mono text-xs text-destructive bg-destructive/10 border border-destructive/20 rounded px-4 py-3"
                >
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="text-sm px-6 py-3 rounded bg-primary text-background font-semibold hover:bg-primary/90 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? contact.form.sendingLabel : contact.form.submitLabel}
              </button>

              {status === 'success' && (
                <p
                  role="status"
                  className="font-mono text-xs text-primary bg-primary/10 border border-primary/20 rounded px-4 py-3"
                >
                  {contact.form.successMessage}
                </p>
              )}
            </form>
          </FadeUp>
        </div>
      </main>
    </>
  );
}

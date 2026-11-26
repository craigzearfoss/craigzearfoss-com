import { Helmet } from '@dr.pogodin/react-helmet';
import { projects } from 'virtual:content';

export default function ProjectsPage() {
  return (
    <>
      <Helmet>
        <title>Projects — Craig Zearfoss</title>
        <meta name="description" content="Portfolio of projects built by Craig Zearfoss." />
      </Helmet>
      <main className="max-w-6xl mx-auto px-6 py-24">
        <p className="font-mono text-xs text-primary mb-2 uppercase tracking-widest">{projects.label}</p>
        <h1 className="text-4xl font-bold text-foreground mb-4">{projects.title}</h1>
        <div className="h-px w-12 bg-primary mb-10" />
        <p className="text-muted-foreground font-mono text-sm">{projects.placeholder}</p>
      </main>
    </>
  );
}

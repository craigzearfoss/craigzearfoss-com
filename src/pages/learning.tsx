import { Helmet } from '@dr.pogodin/react-helmet';
import { learning } from 'virtual:content';
import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Search, X, ExternalLink, Award } from 'lucide-react';

// ─── Types ───────────────────────────────────────────────────────────────────

interface Course {
  id: number;
  name: string | null;
  academy: string | null;
  instructor: string | null;
  completed: string | null;
  certificate_url: string | null;
  hours: number | null;
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

interface CoursesResponse {
  data: Course[];
  pagination: Pagination;
}

interface Filters {
  name: string;
  academy: string;
  instructor: string;
  after: string;
  before: string;
}

const EMPTY_FILTERS: Filters = { name: '', academy: '', instructor: '', after: '', before: '' };

// ─── Helpers ─────────────────────────────────────────────────────────────────

function formatDate(dateStr: string | null): string {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function buildQuery(filters: Filters, page: number): string {
  const p = new URLSearchParams({ page: String(page) });
  if (filters.name)       p.set('name',       filters.name);
  if (filters.academy)    p.set('academy',    filters.academy);
  if (filters.instructor) p.set('instructor', filters.instructor);
  if (filters.after)      p.set('after',      filters.after);
  if (filters.before)     p.set('before',     filters.before);
  return p.toString();
}

function hasActiveFilters(f: Filters): boolean {
  return Object.values(f).some((v) => v.trim() !== '');
}

// ─── Typeahead input ──────────────────────────────────────────────────────────

interface TypeaheadProps {
  id: string;
  label: string;
  field: 'name' | 'academy' | 'instructor';
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}

function TypeaheadInput({ id, label, field, value, onChange, placeholder }: TypeaheadProps) {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const fetchSuggestions = useCallback(async (q: string) => {
    if (q.trim().length < 1) { setSuggestions([]); setOpen(false); return; }
    try {
      const res = await fetch(`/api/courses/suggestions?field=${field}&q=${encodeURIComponent(q)}`);
      const json = await res.json() as { suggestions: string[] };
      setSuggestions(json.suggestions ?? []);
      setOpen((json.suggestions ?? []).length > 0);
    } catch {
      setSuggestions([]);
    }
  }, [field]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    onChange(v);
    setActiveIdx(-1);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => fetchSuggestions(v), 200);
  };

  const pick = (s: string) => {
    onChange(s);
    setSuggestions([]);
    setOpen(false);
    setActiveIdx(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); setActiveIdx((i) => Math.min(i + 1, suggestions.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActiveIdx((i) => Math.max(i - 1, 0)); }
    else if (e.key === 'Enter' && activeIdx >= 0) { e.preventDefault(); pick(suggestions[activeIdx]); }
    else if (e.key === 'Escape') { setOpen(false); setActiveIdx(-1); }
  };

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
        setActiveIdx(-1);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div ref={wrapperRef} className="relative flex flex-col gap-1.5">
      <label htmlFor={id} className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type="text"
          autoComplete="off"
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onFocus={() => value.trim().length >= 1 && suggestions.length > 0 && setOpen(true)}
          placeholder={placeholder}
          role="combobox"
          aria-expanded={open}
          aria-autocomplete="list"
          aria-controls={`${id}-listbox`}
          aria-activedescendant={activeIdx >= 0 ? `${id}-opt-${activeIdx}` : undefined}
          className="w-full bg-secondary/60 border border-border rounded px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors pr-7"
        />
        {value && (
          <button
            type="button"
            onClick={() => { onChange(''); setSuggestions([]); setOpen(false); }}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            aria-label={`Clear ${label}`}
          >
            <X size={13} />
          </button>
        )}
      </div>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={`${id}-listbox`}
            role="listbox"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.12 }}
            className="absolute top-full left-0 right-0 z-50 mt-1 rounded border border-border bg-card shadow-xl overflow-hidden"
          >
            {suggestions.map((s, i) => (
              <li
                key={s}
                id={`${id}-opt-${i}`}
                role="option"
                aria-selected={i === activeIdx}
                onMouseDown={() => pick(s)}
                className={[
                  'px-3 py-2 text-sm cursor-pointer transition-colors',
                  i === activeIdx
                    ? 'bg-primary text-background'
                    : 'text-foreground hover:bg-secondary',
                ].join(' ')}
              >
                {s}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Date input ───────────────────────────────────────────────────────────────

interface DateFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
}

function DateField({ id, label, value, onChange }: DateFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type="date"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-secondary/60 border border-border rounded px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors [color-scheme:dark] pr-7"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            aria-label={`Clear ${label}`}
          >
            <X size={13} />
          </button>
        )}
      </div>
    </div>
  );
}


// ─── Course Detail Overlay ────────────────────────────────────────────────────

interface CourseDetailOverlayProps {
  course: Course;
  onClose: () => void;
}

function CourseDetailOverlay({ course, onClose }: CourseDetailOverlayProps) {
  // Close on backdrop click
  const handleBackdrop = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  const isImage = (url: string) => /\.(png|jpe?g|gif|webp|svg)$/i.test(url);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleBackdrop}
      >
        <motion.div
          className="relative w-full max-w-lg rounded-xl border border-border bg-card shadow-2xl overflow-hidden"
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ duration: 0.2, ease: 'easeOut' as const }}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-border bg-secondary/40">
            <div className="flex items-center gap-3 min-w-0">
              <Award size={18} className="text-primary shrink-0" />
              <h2 className="text-base font-semibold text-foreground leading-snug truncate">
                {course.name ?? '—'}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="shrink-0 p-1 rounded text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              aria-label="Close details"
            >
              <X size={16} />
            </button>
          </div>

          {/* Body */}
          <div className="px-6 py-5 space-y-4">
            {/* Fields grid */}
            <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
              <div>
                <dt className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-1">Academy</dt>
                <dd className="text-sm text-primary font-mono">{course.academy ?? '—'}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-1">Instructor</dt>
                <dd className="text-sm text-foreground">{course.instructor ?? '—'}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-1">Completed</dt>
                <dd className="text-sm text-foreground font-mono">{formatDate(course.completed)}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-1">Hours</dt>
                <dd className="text-sm text-foreground font-mono">
                  {course.hours != null ? course.hours.toString() : '—'}
                </dd>
              </div>
            </dl>

            {/* Certificate preview */}
            {course.certificate_url && (
              <div className="pt-2 border-t border-border">
                <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-3">Certificate</p>
                {isImage(course.certificate_url) ? (
                  <a
                    href={course.certificate_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block relative rounded-lg overflow-hidden border border-border hover:border-primary/60 transition-colors"
                    aria-label="Open certificate in new tab"
                  >
                    <img
                      src={course.certificate_url}
                      alt="Certificate"
                      className="w-full max-h-48 object-contain bg-secondary/40"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/40 transition-colors pointer-events-none">
                      <ExternalLink size={20} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </a>
                ) : (
                  <a
                    href={course.certificate_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-primary/40 bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 hover:border-primary/70 transition-colors"
                  >
                    <ExternalLink size={14} />
                    View Certificate
                  </a>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function LearningPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [pagination, setPagination] = useState<Pagination>({ page: 1, limit: 10, total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Draft filters (what the user is typing)
  const [draft, setDraft] = useState<Filters>(EMPTY_FILTERS);
  // Committed filters (what was last submitted)
  const [committed, setCommitted] = useState<Filters>(EMPTY_FILTERS);

  const fetchCourses = useCallback(async (filters: Filters, page: number) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/courses?${buildQuery(filters, page)}`);
      if (!res.ok) throw new Error('Failed to load courses');
      const json: CoursesResponse = await res.json();
      setCourses(json.data);
      setPagination(json.pagination);
    } catch (err) {
      setError(String(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCourses(EMPTY_FILTERS, 1);
  }, [fetchCourses]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCommitted(draft);
    fetchCourses(draft, 1);
  };

  const handleClearAll = () => {
    setDraft(EMPTY_FILTERS);
    setCommitted(EMPTY_FILTERS);
    fetchCourses(EMPTY_FILTERS, 1);
  };

  const goToPage = (page: number) => {
    if (page < 1 || page > pagination.totalPages) return;
    fetchCourses(committed, page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const start = (pagination.page - 1) * pagination.limit + 1;
  const end = Math.min(pagination.page * pagination.limit, pagination.total);
  const active = hasActiveFilters(committed);

  return (
    <>
      <Helmet>
        <title>Learning — Craig Zearfoss</title>
        <meta
          name="description"
          content="Courses and certifications completed by Craig Zearfoss across web development, cloud, and software engineering."
        />
      </Helmet>

      <main className="max-w-5xl mx-auto px-6 py-16">

        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' as const }}
          className="mb-10"
        >
          <p className="font-mono text-xs text-primary mb-2 uppercase tracking-widest">{learning.hero.eyebrow}</p>
          <h1 className="text-4xl font-bold text-foreground mb-4">{learning.hero.title}</h1>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl">{learning.hero.description}</p>
        </motion.div>

        {/* Filter form */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: 'easeOut' as const }}
          className="rounded-lg border border-border bg-card p-5 mb-6"
        >
          <form onSubmit={handleSubmit} noValidate>
            {/* Text filters row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
              <TypeaheadInput
                id="filter-name"
                label="Name"
                field="name"
                value={draft.name}
                onChange={(v) => setDraft((d) => ({ ...d, name: v }))}
                placeholder="e.g. React"
              />
              <TypeaheadInput
                id="filter-academy"
                label="Academy"
                field="academy"
                value={draft.academy}
                onChange={(v) => setDraft((d) => ({ ...d, academy: v }))}
                placeholder="e.g. Udemy"
              />
              <TypeaheadInput
                id="filter-instructor"
                label="Instructor"
                field="instructor"
                value={draft.instructor}
                onChange={(v) => setDraft((d) => ({ ...d, instructor: v }))}
                placeholder="e.g. Colt Steele"
              />
            </div>

            {/* Date filters + submit row */}
            <div className="flex flex-col sm:flex-row sm:items-end gap-4">
              <div className="grid grid-cols-2 gap-4 flex-1">
                <DateField
                  id="filter-after"
                  label="Completed After"
                  value={draft.after}
                  onChange={(v) => setDraft((d) => ({ ...d, after: v }))}
                />
                <DateField
                  id="filter-before"
                  label="Completed Before"
                  value={draft.before}
                  onChange={(v) => setDraft((d) => ({ ...d, before: v }))}
                />
              </div>

              {/* Actions — bottom right */}
              <div className="flex items-center gap-2 sm:pb-0 justify-end sm:justify-start shrink-0">
                {hasActiveFilters(draft) && (
                  <button
                    type="button"
                    onClick={handleClearAll}
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors px-3 py-2 rounded border border-border hover:border-foreground/30"
                  >
                    Clear all
                  </button>
                )}
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded bg-primary text-background text-sm font-semibold hover:bg-primary/90 transition-colors"
                >
                  <Search size={14} />
                  Search
                </button>
              </div>
            </div>
          </form>
        </motion.div>

        {/* Active filter chips */}
        {active && (
          <div className="flex flex-wrap gap-2 mb-4">
            {committed.name && (
              <span className="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-1 rounded-full bg-primary/15 text-primary border border-primary/30">
                name: {committed.name}
                <button onClick={() => { const f = { ...draft, name: '' }; setDraft(f); setCommitted(f); fetchCourses(f, 1); }} aria-label="Remove name filter"><X size={11} /></button>
              </span>
            )}
            {committed.academy && (
              <span className="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-1 rounded-full bg-primary/15 text-primary border border-primary/30">
                academy: {committed.academy}
                <button onClick={() => { const f = { ...draft, academy: '' }; setDraft(f); setCommitted(f); fetchCourses(f, 1); }} aria-label="Remove academy filter"><X size={11} /></button>
              </span>
            )}
            {committed.instructor && (
              <span className="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-1 rounded-full bg-primary/15 text-primary border border-primary/30">
                instructor: {committed.instructor}
                <button onClick={() => { const f = { ...draft, instructor: '' }; setDraft(f); setCommitted(f); fetchCourses(f, 1); }} aria-label="Remove instructor filter"><X size={11} /></button>
              </span>
            )}
            {committed.after && (
              <span className="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-1 rounded-full bg-primary/15 text-primary border border-primary/30">
                after: {committed.after}
                <button onClick={() => { const f = { ...draft, after: '' }; setDraft(f); setCommitted(f); fetchCourses(f, 1); }} aria-label="Remove after filter"><X size={11} /></button>
              </span>
            )}
            {committed.before && (
              <span className="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-1 rounded-full bg-primary/15 text-primary border border-primary/30">
                before: {committed.before}
                <button onClick={() => { const f = { ...draft, before: '' }; setDraft(f); setCommitted(f); fetchCourses(f, 1); }} aria-label="Remove before filter"><X size={11} /></button>
              </span>
            )}
          </div>
        )}

        {/* Table card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15, ease: 'easeOut' as const }}
          className="rounded-lg border border-border bg-card overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/60">
                  <th className="text-left px-5 py-3.5 font-semibold text-foreground">Name</th>
                  <th className="text-left px-5 py-3.5 font-semibold text-foreground">Academy</th>
                  <th className="text-left px-5 py-3.5 font-semibold text-foreground hidden md:table-cell">Instructor</th>
                  <th className="text-left px-5 py-3.5 font-semibold text-foreground hidden sm:table-cell">Completed</th>
                </tr>
              </thead>
              <tbody>
                {loading && (
                  <tr>
                    <td colSpan={4} className="px-5 py-12 text-center text-muted-foreground">
                      <span className="font-mono text-sm">Loading courses...</span>
                    </td>
                  </tr>
                )}
                {error && !loading && (
                  <tr>
                    <td colSpan={4} className="px-5 py-12 text-center text-destructive">
                      <span className="font-mono text-sm">{error}</span>
                    </td>
                  </tr>
                )}
                {!loading && !error && courses.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-5 py-12 text-center text-muted-foreground">
                      <span className="font-mono text-sm">No courses match your filters.</span>
                    </td>
                  </tr>
                )}
                {!loading && !error && courses.map((course, i) => (
                  <tr
                    key={course.id}
                    className={[
                      'border-b border-border last:border-0 transition-colors hover:bg-secondary/40',
                      i % 2 === 0 ? '' : 'bg-secondary/20',
                    ].join(' ')}
                  >
                    <td className="px-5 py-3.5 text-foreground font-medium leading-snug">
                      <button
                        type="button"
                        title="View details"
                        onClick={() => setSelectedCourse(course)}
                        className="text-left hover:text-primary hover:underline underline-offset-2 transition-colors cursor-pointer"
                      >
                        {course.name ?? '—'}
                      </button>
                    </td>
                    <td className="px-5 py-3.5 text-primary font-mono text-xs">{course.academy ?? '—'}</td>
                    <td className="px-5 py-3.5 text-muted-foreground hidden md:table-cell">{course.instructor ?? '—'}</td>
                    <td className="px-5 py-3.5 text-muted-foreground font-mono text-xs hidden sm:table-cell whitespace-nowrap">
                      {formatDate(course.completed)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination footer */}
          {!loading && !error && pagination.totalPages > 1 && (
            <div className="flex items-center justify-between px-5 py-4 border-t border-border bg-secondary/30">
              <p className="text-xs text-muted-foreground font-mono">
                {start}–{end} of {pagination.total} course{pagination.total !== 1 ? 's' : ''}
              </p>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => goToPage(pagination.page - 1)}
                  disabled={pagination.page <= 1}
                  className="p-1.5 rounded text-muted-foreground hover:text-foreground hover:bg-secondary disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  aria-label="Previous page"
                >
                  <ChevronLeft size={16} />
                </button>
                {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => goToPage(p)}
                    className={[
                      'w-8 h-8 rounded text-xs font-mono transition-colors',
                      p === pagination.page
                        ? 'bg-primary text-background font-semibold'
                        : 'text-muted-foreground hover:text-foreground hover:bg-secondary',
                    ].join(' ')}
                    aria-label={`Page ${p}`}
                    aria-current={p === pagination.page ? 'page' : undefined}
                  >
                    {p}
                  </button>
                ))}
                <button
                  onClick={() => goToPage(pagination.page + 1)}
                  disabled={pagination.page >= pagination.totalPages}
                  className="p-1.5 rounded text-muted-foreground hover:text-foreground hover:bg-secondary disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  aria-label="Next page"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Single-page count */}
          {!loading && !error && pagination.totalPages <= 1 && pagination.total > 0 && (
            <div className="px-5 py-4 border-t border-border bg-secondary/30">
              <p className="text-xs text-muted-foreground font-mono">
                {pagination.total} course{pagination.total !== 1 ? 's' : ''}
              </p>
            </div>
          )}
        </motion.div>

      </main>

      {/* Course detail overlay */}
      {selectedCourse && (
        <CourseDetailOverlay course={selectedCourse} onClose={() => setSelectedCourse(null)} />
      )}
    </>
  );
}

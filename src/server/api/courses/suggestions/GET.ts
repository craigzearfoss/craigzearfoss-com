import type { Request, Response } from 'express';
import { db } from '../../../db/client.js';
import { courses } from '../../../db/schema.js';
import { like } from 'drizzle-orm';

const ALLOWED_FIELDS = ['name', 'academy', 'instructor'] as const;
type AllowedField = typeof ALLOWED_FIELDS[number];

export default async function handler(req: Request, res: Response) {
  try {
    const field = String(req.query.field ?? '') as AllowedField;
    const q     = String(req.query.q ?? '').trim();

    if (!ALLOWED_FIELDS.includes(field)) {
      return res.status(400).json({ error: 'Invalid field. Must be name, academy, or instructor.' });
    }
    if (q.length < 1) {
      return res.json({ suggestions: [] });
    }

    const col = courses[field];

    const rows = await db
      .selectDistinct({ value: col })
      .from(courses)
      .where(like(col, `%${q}%`))
      .orderBy(col)
      .limit(8);

    const suggestions = rows
      .map((r) => r.value)
      .filter((v): v is string => v !== null);

    res.json({ suggestions });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch suggestions', message: String(error) });
  }
}

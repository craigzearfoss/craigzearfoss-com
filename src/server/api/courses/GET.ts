import type { Request, Response } from 'express';
import { db } from '../../db/client.js';
import { courses } from '../../db/schema.js';
import { sql, and, like, gte, lte, SQL } from 'drizzle-orm';

export default async function handler(req: Request, res: Response) {
  try {
    const page = Math.max(1, parseInt(String(req.query.page ?? '1'), 10));
    const limit = 10;
    const offset = (page - 1) * limit;

    const name       = String(req.query.name       ?? '').trim();
    const academy    = String(req.query.academy    ?? '').trim();
    const instructor = String(req.query.instructor ?? '').trim();
    const before     = String(req.query.before     ?? '').trim();
    const after      = String(req.query.after      ?? '').trim();

    const conditions: SQL[] = [];
    if (name)       conditions.push(like(courses.name,       `%${name}%`));
    if (academy)    conditions.push(like(courses.academy,    `%${academy}%`));
    if (instructor) conditions.push(like(courses.instructor, `%${instructor}%`));
    if (after)      conditions.push(gte(courses.completed,   new Date(after)));
    if (before)     conditions.push(lte(courses.completed,   new Date(before)));

    const where = conditions.length > 0 ? and(...conditions) : undefined;

    const [rows, countRows] = await Promise.all([
      db.select().from(courses).where(where).limit(limit).offset(offset),
      db.select({ count: sql<number>`COUNT(*)` }).from(courses).where(where),
    ]);

    const total = Number(countRows[0]?.count ?? 0);

    res.json({
      data: rows,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch courses', message: String(error) });
  }
}

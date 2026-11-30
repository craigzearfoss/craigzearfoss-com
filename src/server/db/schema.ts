/**
 * Drizzle ORM schema entrypoint.
 *
 * Define your database tables here by exporting mysqlTable instances.
 *
 * Example:
 * export const users = mysqlTable('users', {
 *   id: int('id').primaryKey().autoincrement(),
 *   name: varchar('name', { length: 255 }).notNull(),
 *   email: varchar('email', { length: 255 }).notNull().unique(),
 *   createdAt: timestamp('created_at').defaultNow(),
 * });
 *
 * After modifying this file:
 * 1. Run: npx drizzle-kit generate
 * 2. Run: npx drizzle-kit migrate
 * 3. Call: database__listTables to verify
 */
export {};

import { mysqlTable, int, varchar, date, float } from 'drizzle-orm/mysql-core';

export const courses = mysqlTable('courses', {
  id: int('id', { unsigned: true }).primaryKey().autoincrement(),
  name: varchar('name', { length: 255 }),
  academy: varchar('academy', { length: 255 }),
  instructor: varchar('instructor', { length: 255 }),
  completed: date('completed'),
  certificate_url: varchar('certificate_url', { length: 2048 }),
  hours: float('hours'),
});


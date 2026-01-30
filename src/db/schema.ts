import { createId } from "@paralleldrive/cuid2";
import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const usersTable = sqliteTable("users", {
	id: integer().primaryKey({ autoIncrement: true }),
	email: text().notNull().unique(),
	password: text().notNull(),
	createdAt: text().default(sql`(CURRENT_TIMESTAMP)`).notNull(),
	updatedAt: text().default(sql`(CURRENT_TIMESTAMP)`).notNull(),
});
export type SelectUser = typeof usersTable.$inferSelect;
export type InsertUser = typeof usersTable.$inferInsert;

export const sessionsTable = sqliteTable("sessions", {
	id: integer().primaryKey({ autoIncrement: true }),
	token: text()
		.notNull()
		.$defaultFn(() => createId())
		.unique(),
	userId: integer()
		.notNull()
		.references(() => usersTable.id, { onDelete: "cascade" }),
	createdAt: text().default(sql`(CURRENT_TIMESTAMP)`).notNull(),
	updatedAt: text().default(sql`(CURRENT_TIMESTAMP)`).notNull(),
});
export type SelectSession = typeof sessionsTable.$inferSelect;
export type InsertSession = typeof sessionsTable.$inferInsert;

export const listsTable = sqliteTable("lists", {
	id: integer().primaryKey({ autoIncrement: true }),
	userId: integer()
		.notNull()
		.references(() => usersTable.id, { onDelete: "cascade" }),
	title: text().notNull(),
	sortOrder: integer().notNull().default(0),
	createdAt: text().default(sql`(CURRENT_TIMESTAMP)`).notNull(),
	updatedAt: text().default(sql`(CURRENT_TIMESTAMP)`).notNull(),
});
export type SelectList = typeof listsTable.$inferSelect;
export type InsertList = typeof listsTable.$inferInsert;

export const itemsTable = sqliteTable("items", {
	id: integer().primaryKey({ autoIncrement: true }),
	listId: integer()
		.notNull()
		.references(() => listsTable.id, { onDelete: "cascade" }),
	title: text().notNull(),
	isDone: integer({ mode: "boolean" }).notNull().default(false),
	order: integer().notNull().default(0),
	createdAt: text().default(sql`(CURRENT_TIMESTAMP)`).notNull(),
	updatedAt: text().default(sql`(CURRENT_TIMESTAMP)`).notNull(),
});
export type SelectItem = typeof itemsTable.$inferSelect;
export type InsertItem = typeof itemsTable.$inferInsert;

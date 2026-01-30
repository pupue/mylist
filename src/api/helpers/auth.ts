import { eq } from "drizzle-orm";
import type { Context } from "hono";
import { getCookie } from "hono/cookie";
import { db } from "@/db";
import { sessionsTable } from "@/db/schema";

export async function getCurrentUserId(c: Context): Promise<number | null> {
	const token = getCookie(c, "token");
	if (!token) return null;

	const [session] = await db
		.select({ userId: sessionsTable.userId })
		.from(sessionsTable)
		.where(eq(sessionsTable.token, token));

	return session?.userId ?? null;
}

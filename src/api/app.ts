import { createId } from "@paralleldrive/cuid2";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { Hono } from "hono";
import { deleteCookie, getCookie, setCookie } from "hono/cookie";
import { db } from "@/db";
import { listsTable, sessionsTable, usersTable } from "@/db/schema";
import { getCurrentUserId } from "./helpers/auth";

export const app = new Hono().basePath("/api");

const routes = app
	.post("/signup", async (c) => {
		const { email, password } = await c.req.json();
		const passwordHash = await bcrypt.hash(password, 10);

		const [user] = await db
			.insert(usersTable)
			.values({ email, password: passwordHash })
			.returning({ id: usersTable.id });

		const token = createId();
		await db.insert(sessionsTable).values({ token, userId: user.id });

		setCookie(c, "token", token, {
			httpOnly: true,
			path: "/",
			sameSite: "Lax",
			secure: process.env.NODE_ENV === "production",
		});

		return c.json({ user: { id: user.id } }, 201);
	})
	.post("/login", async (c) => {
		const { email, password } = await c.req.json();

		const [user] = await db
			.select({ id: usersTable.id, passwordHash: usersTable.password })
			.from(usersTable)
			.where(eq(usersTable.email, email));

		if (!user) return c.json({ user: null }, 401);

		const ok = await bcrypt.compare(password, user.passwordHash);
		if (!ok) return c.json({ user: null }, 401);

		const token = createId();
		await db.insert(sessionsTable).values({ token, userId: user.id });

		setCookie(c, "token", token, {
			httpOnly: true,
			path: "/",
			sameSite: "Lax",
			secure: process.env.NODE_ENV === "production",
		});

		return c.json({ user: { id: user.id } });
	})
	.post("/logout", async (c) => {
		const token = getCookie(c, "token");
		if (token) {
			await db.delete(sessionsTable).where(eq(sessionsTable.token, token));
		}
		deleteCookie(c, "token");
		return c.json({ ok: true });
	})
	.get("/me", async (c) => {
		const userId = await getCurrentUserId(c);
		if (!userId) return c.json({ user: null });
		return c.json({ user: { id: userId } });
	})
	.get("/lists", async (c) => {
		const userId = await getCurrentUserId(c);
		if (!userId) return c.json({ error: "unauthorized" }, 401);

		const lists = await db
			.select({
				id: listsTable.id,
				title: listsTable.title,
				sortOrder: listsTable.sortOrder,
			})
			.from(listsTable)
			.where(eq(listsTable.userId, userId));

		return c.json({ lists });
	});

export type AppType = typeof routes;

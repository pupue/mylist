import { eq } from "drizzle-orm";
import { db } from "@/db";
import { listsTable } from "@/db/schema";

export async function getListsByUserId(userId: number) {
	return db
		.select({
			id: listsTable.id,
			title: listsTable.title,
			createdAt: listsTable.createdAt,
		})
		.from(listsTable)
		.where(eq(listsTable.userId, userId))
		.orderBy(listsTable.createdAt);
}

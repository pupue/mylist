import { eq } from "drizzle-orm";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { sessionsTable } from "@/db/schema";

export default async function AuthenticatedLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	// 1) Cookie を読む
	const cookieStore = await cookies();
	const token = cookieStore.get("token")?.value;

	if (!token) {
		redirect("/login");
	}

	// 2) sessions を DB で確認
	const [session] = await db
		.select({ userId: sessionsTable.userId })
		.from(sessionsTable)
		.where(eq(sessionsTable.token, token));

	if (!session) {
		redirect("/login");
	}

	// 3) OKなら表示
	return <>{children}</>;
}

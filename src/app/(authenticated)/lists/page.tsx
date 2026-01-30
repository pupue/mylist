import { Suspense } from "react";
import Lists from "./lists";

export default async function ListsPage() {
	return (
		<main className="min-h-screen bg-neutral-50 p-6">
			<div className="max-w-3xl mx-auto">
				<header className="flex items-center justify-between mb-6">
					<h1 className="text-xl font-semibold text-neutral-900">リスト一覧</h1>
					<button type="button" className="rounded-xl bg-neutral-900 text-white text-sm px-4 py-2">
						新しいリスト
					</button>
				</header>

				<Suspense fallback={<p>Loading...</p>}>
					<Lists />
				</Suspense>

				<div className="mt-8 text-right">
					<span className="text-sm text-neutral-600 underline cursor-pointer">
						ログアウト
					</span>
				</div>
			</div>
		</main>
	);
}

// app/lists/[listId]/page.tsx
export default function ListDetailPage() {
	return (
		<main className="min-h-screen bg-neutral-50 p-6">
			<div className="max-w-3xl mx-auto">
				<header className="mb-6">
					<div className="flex items-center gap-3 mb-2">
						<span className="text-sm underline cursor-pointer text-neutral-600">
							← リスト一覧
						</span>
					</div>
					<h1 className="text-xl font-semibold text-neutral-900">
						買い物リスト
					</h1>
				</header>

				<div className="bg-white border border-neutral-200 rounded-xl overflow-hidden">
					<div className="grid grid-cols-[32px_1fr] gap-x-2 px-4 py-3 border-b border-neutral-200 text-sm text-neutral-600">
						<div></div>
						<div>内容</div>
					</div>

					{[
						{ text: "牛乳", done: false },
						{ text: "パン", done: true },
						{ text: "洗剤", done: false },
					].map((item, i) => (
						<div
							key={`item-${i+1}`}
							className="grid grid-cols-[32px_1fr] gap-x-2 px-4 py-3 border-b last:border-b-0 border-neutral-100 items-center"
						>
							<input type="checkbox" checked={item.done} readOnly />
							<div
								className={`text-sm ${
									item.done
										? "line-through text-neutral-400"
										: "text-neutral-900"
								}`}
							>
								{item.text}
							</div>
						</div>
					))}

					<div className="px-4 py-3 border-t border-neutral-200">
						<input
							type="text"
							placeholder="新しい項目を追加"
							className="w-full text-sm rounded-lg border border-neutral-300 px-3 py-2"
						/>
					</div>
				</div>
			</div>
		</main>
	);
}

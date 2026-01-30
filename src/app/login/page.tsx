export default function LoginPage() {
	return (
		<main className="min-h-screen bg-neutral-50 flex items-center justify-center p-6">
			<div className="w-full max-w-md bg-white border border-neutral-200 rounded-2xl p-6">
				<h1 className="text-xl font-semibold text-neutral-900 mb-2">
					ログイン
				</h1>
				<p className="text-sm text-neutral-600 mb-6">
					メールアドレスとパスワードを入力してください
				</p>

				<form className="space-y-4">
					<div>
						<label
							htmlFor="email"
							className="block text-sm text-neutral-800 mb-1"
						>
							メールアドレス
						</label>
						<input
							type="email"
							placeholder="you@example.com"
							className="w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
						/>
					</div>

					<div>
						<label
							htmlFor="password"
							className="block text-sm text-neutral-800 mb-1"
						>
							パスワード
						</label>
						<input
							type="password"
							placeholder="••••••••"
							className="w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
						/>
					</div>

					<button
						type="button"
						className="w-full rounded-xl bg-neutral-900 text-white text-sm py-2.5"
					>
						ログイン
					</button>

					<div className="flex justify-between text-sm text-neutral-600 pt-2">
						<span className="underline">新規登録</span>
						<span className="underline">パスワードを忘れた</span>
					</div>
				</form>
			</div>
		</main>
	);
}

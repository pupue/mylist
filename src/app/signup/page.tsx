"use client";

import { useRouter } from "next/navigation";
import type React from "react";
import { useState } from "react";

export default function SignupPage() {
	const router = useRouter();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");

	async function handleSubmit(e: React.SyntheticEvent) {
		e.preventDefault();
		// q: fetchはもっと簡単に書けないの？
		const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/signup`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ email, password }),
		});

		if (res.ok) {
			router.push("/lists");
		}
	}

	return (
		<main className="min-h-screen bg-neutral-50 flex items-center justify-center p-6">
			<div className="w-full max-w-md bg-white border border-neutral-200 rounded-2xl p-6">
				<h1 className="text-xl font-semibold text-neutral-900 mb-2">
					新規登録
				</h1>
				<p className="text-sm text-neutral-600 mb-6">
					メールアドレスとパスワードを入力してください
				</p>

				<form onSubmit={handleSubmit} className="space-y-4">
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
							value={email}
							onChange={(e) => setEmail(e.target.value)}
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
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							className="w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
						/>
					</div>

					<div>
						<label
							htmlFor="passwordConfirm"
							className="block text-sm text-neutral-800 mb-1"
						>
							パスワード（確認）
						</label>
						<input
							type="password"
							placeholder="••••••••"
							className="w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm"
						/>
					</div>

					<button
						type="submit"
						className="w-full rounded-xl bg-neutral-900 text-white text-sm py-2.5"
					>
						登録する
					</button>

					<div className="pt-2 text-sm text-neutral-600 text-center">
						<span className="underline cursor-pointer">ログインに戻る</span>
					</div>
				</form>
			</div>
		</main>
	);
}

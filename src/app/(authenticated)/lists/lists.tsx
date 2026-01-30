"use client";

import { useAtomValue } from "jotai";
import { listsAtom } from "@/atoms/lists";

export default function Lists() {
	const lists = useAtomValue(listsAtom);

	return (
		<ul className="space-y-3">
			{lists
				.sort((a, b) => a.sortOrder - b.sortOrder)
				.map((list) => (
					<li
						key={list.id}
						className="bg-white border border-neutral-200 rounded-xl px-4 py-3 hover:bg-neutral-50 cursor-pointer"
					>
						<div className="text-neutral-900 text-sm font-medium">
							{list.title}
						</div>
					</li>
				))}
		</ul>
	);
}

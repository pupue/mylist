import { atom } from "jotai";
import { client } from "@/api/client";

export const listsAtom = atom(async () => {
	if (typeof window === "undefined") return [];

	const res = await client.api.lists.$get();
	const data = await res.json();

	if ("error" in data) {
		throw new Error(data.error);
	}

	return data.lists;
});

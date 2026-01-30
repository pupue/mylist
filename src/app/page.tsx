export default async function Home() {
	const data = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/me`, {
		cache: "no-store",
	});
	const user = await data.json();
	console.log(user);

	return <div>home</div>;
}

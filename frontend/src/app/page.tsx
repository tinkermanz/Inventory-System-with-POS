import Link from "next/link";

export default function Home() {
	return (
		<main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-700 to-emerald-600">
			<div className="text-center space-y-6">
				<h1 className="text-6xl font-bold text-white">
					Welcome to Smart POS System
				</h1>
				<div className="flex justify-center space-x-4">
					<Link
						href="/login"
						className="px-6 py-3  bg-white text-gray-800 font-semibold rounded-xl hover:bg-gray-100 transition"
					>
						Login
					</Link>
					<Link
						href="/register"
						className="px-6 py-3 bg-white text-gray-800 font-semibold rounded-xl hover:bg-gray-100 transition"
					>
						Register
					</Link>
				</div>
			</div>
		</main>
	);
}

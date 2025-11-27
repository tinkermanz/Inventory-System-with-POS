"use client";

import { Button } from "@/components/ui/button";
import { IconLoader2 } from "@tabler/icons-react";
import { X } from "lucide-react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { useState } from "react";

const POS = () => {
	const { status } = useSession();
	const [cartVisible, setCartVisible] = useState(false);

	if (status === "loading") {
		return (
			<IconLoader2 className="size-10 animate-spin mx0-auto h-screen text-gray-500" />
		);
	}
	if (status === "unauthenticated") redirect("/login");

	return (
		<div className="flex flex-col md:flex-row h-screen relative bg-background text-foreground">
			<Button
				onClick={() => setCartVisible(true)}
				className="md:hidden fixed bottom-4 right-4 z-50"
			>
				View Cart
			</Button>

			<div className="flex-1 p-4 pt-0 overflow-auto">
				<div className="sticky top-0 bg-background z-20 pb-2 mb-2 pt-2">
					<div className="flex justify-between items-center mb-2">
						<h1 className="text-xl font-bold">Point of Sale</h1>
						<div className="flex items-center gap-2">
							<Link href="/dashboard">
								<Button size="icon" variant="ghost">
									<X className="w-5 h-5" />
								</Button>
							</Link>
						</div>
					</div>
				</div>
			</div>

			<div
				className={`fixed md:static top-0 right-0 h-full w-80 bg-muted border-1 p-4 overflow-auto z-40 ${
					cartVisible ? "block" : "hidden"
				} md:block`}
			>
				<div className="flex justify-between items-center mb-4 ">
					<h2 className="text-xl font-bold">Cart</h2>
					<Button
						className="md:hidden"
						size="icon"
						variant="ghost"
						onClick={() => setCartVisible(false)}
					>
						<X className="w-4 h-4" />
					</Button>
				</div>
			</div>
		</div>
	);
};

export default POS;

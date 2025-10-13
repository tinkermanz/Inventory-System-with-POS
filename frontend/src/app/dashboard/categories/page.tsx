"use client";

import {
	Card,
	CardAction,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { columns } from "./features/colums";
import { DataTable } from "./features/data-table";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import axiosInstance from "@/lib/axios";

const page = () => {
	const [categories, setCategories] = useState([]);
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		axiosInstance
			.get("/api/categories")
			.then((response) => {
				const data = response.data.data.map((item) => ({
					id: item.id,
					name: item.name,
					description: item.description,
					documentId: item.documentId,
				}));
				setCategories(data);
			})
			.catch((error) => {
				console.error("Failed to fetch categories", error);
			})
			.finally(() => setLoading(false));
	}, []);
	return (
		<div className="py-4 md:py-6 px-4 lg:px-6">
			<Card className="@continer/card">
				<CardHeader>
					<CardTitle>Categories</CardTitle>
					<CardDescription>
						<span>List of categories</span>
					</CardDescription>

					<CardAction>
						<Button>Add a new record</Button>
					</CardAction>
				</CardHeader>

				<CardContent>
					<DataTable columns={columns} data={categories} />
				</CardContent>
			</Card>
		</div>
	);
};

export default page;

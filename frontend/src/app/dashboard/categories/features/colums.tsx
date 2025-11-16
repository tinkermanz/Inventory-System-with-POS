"use client";

import ColumnFilter from "@/components/column-filter";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { IconDotsVertical } from "@tabler/icons-react";
import { ColumnDef } from "@tanstack/react-table";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Payment = {
	id: string;
	amount: number;
	status: "pending" | "processing" | "success" | "failed";
	email: string;
};

export const getColumns = (filters, handleFilterChange, onEdit) => [
	{
		accessorKey: "name",
		header: () => (
			<ColumnFilter
				label="Name"
				placeholder="Filter Names..."
				value={filters.name || ""}
				onChange={(val) => handleFilterChange("name", val)}
			/>
		),
		cell: (info) => info.getValue(),
	},
	{
		accessorKey: "description",
		header: () => (
			<ColumnFilter
				label="Description"
				placeholder="Filter Description..."
				value={filters.description || ""}
				onChange={(val) => handleFilterChange("descripton", val)}
			/>
		),
		cell: (info) => info.getValue(),
	},
	{
		id: "actions",
		cell: ({ row }) => (
			<DropdownMenu>
				<DropdownMenuTrigger asChild>
					<Button
						variant="ghost"
						className="data-[state=open]:bg-muted text-muted-foreground flex size-8"
						size="icon"
					>
						<IconDotsVertical />
						<span className="sr-only">Open menu</span>
					</Button>
				</DropdownMenuTrigger>
				<DropdownMenuContent align="end" className="w-32">
					<DropdownMenuItem
						onClick={() => {
							onEdit(row.original);
						}}
					>
						Edit
					</DropdownMenuItem>
					<DropdownMenuSeparator />
					<DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
				</DropdownMenuContent>
			</DropdownMenu>
		),
	},
];

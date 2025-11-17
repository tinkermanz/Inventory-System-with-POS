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
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import Image from "next/image";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Payment = {
	id: string;
	amount: number;
	status: "pending" | "processing" | "success" | "failed";
	email: string;
};

export const getColumns = (filters, handleFilterChange, onEdit, onDelete) => [
	{
		accessorKey: "images",
		header: "Image",
		cell: ({ row }) => {
			<div className="h-12 w-12 rounded-full overflow-hidden">
				{row.original.images && (
					<Image
						src={
							process.env.NEXT_PUBLIC_STRAPI_URL +
							row.original.images.formats?.thumbnail.url
						}
						alt={row.original.name}
						width={50}
						height={50}
						className="object-cover"
					/>
				)}
			</div>;
		},
	},
	{
		accessorKey: "barcode",
		header: () => (
			<ColumnFilter
				label="Barcode"
				placeholder="Filter barcode..."
				value={filters.barcode || ""}
				onChange={(val) => handleFilterChange("barcode", val)}
			/>
		),
		cell: (info) => info.getValue(),
	},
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
		accessorKey: "category.name",
		header: "Category",
	},
	{
		accessorKey: "price",
		header: "Price",
	},
	{
		accessorKey: "stock",
		header: "Stock",
	},
	{
		id: "actions",
		cell: ({ row }) => (
			<>
				<AlertDialog>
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

							<AlertDialogTrigger asChild>
								<DropdownMenuItem variant="destructive">
									Delete
								</DropdownMenuItem>
							</AlertDialogTrigger>
						</DropdownMenuContent>
					</DropdownMenu>
					<AlertDialogContent>
						<AlertDialogHeader>
							<AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
							<AlertDialogDescription>
								This action cannot be undone. This will permanently delete your
								product from our server
							</AlertDialogDescription>
						</AlertDialogHeader>
						<AlertDialogFooter>
							<AlertDialogCancel>Cancel</AlertDialogCancel>
							<AlertDialogAction onClick={() => onDelete(row.original)}>
								Continue
							</AlertDialogAction>
						</AlertDialogFooter>
					</AlertDialogContent>
				</AlertDialog>
			</>
		),
	},
];

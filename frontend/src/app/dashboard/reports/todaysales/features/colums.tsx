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
import { format } from "date-fns";
import Link from "next/link";
// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Payment = {
	id: string;
	amount: number;
	status: "pending" | "processing" | "success" | "failed";
	email: string;
};

export const getColumns = (
	filters: any,
	handleFilterChange: any,
	onDelete: any
) => [
	{
		accessorKey: "invoice_number",
		header: () => (
			<ColumnFilter
				label="Invoice Number"
				placeholder="Filter Invoice number..."
				value={filters.invoice_number || ""}
				onChange={(val: any) => handleFilterChange("invoice_number", val)}
			/>
		),
		cell: (info: any) => info.getValue(),
	},
	{
		accessorKey: "customer_name",
		header: () => (
			<ColumnFilter
				label="Customer Name"
				placeholder="Filter customer name"
				value={filters.customer_name || ""}
				onChange={(val: any) => handleFilterChange("customer_name", val)}
			/>
		),
		cell: (info: any) => info.getValue(),
	},
	{
		accessorKey: "customer_phone",
		header: () => (
			<ColumnFilter
				label="Customer phone"
				placeholder="Filter customer phone"
				value={filters.customer_phone || ""}
				onChange={(val: any) => handleFilterChange("customer_phone", val)}
			/>
		),
		cell: (info: any) => info.getValue(),
	},
	{
		accessorKey: "customer_email",
		header: () => (
			<ColumnFilter
				label="Customer email"
				placeholder="Filter customer email"
				value={filters.customer_email || ""}
				onChange={(val) => handleFilterChange("customer_email", val)}
			/>
		),
		cell: (info) => info.getValue(),
	},
	{
		accessorKey: "date",
		header: () => (
			<ColumnFilter
				label="Date"
				placeholder="Filter date"
				value={filters.date || ""}
				onChange={(val) => handleFilterChange("date", val)}
				type="date"
			/>
		),
		cell: (info) => {
			const date = info.getValue();
			return date ? format(new Date(date), "yyyy-MM-dd hh:mm a") : "N/A";
		},
	},
	{
		accessorKey: "total",
		header: "Total",
		cell: (info) => {
			const total = info.getValue();

			return total ? `$${total.toFixed(2)}` : "N/A";
		},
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
							<Link
								href={`/dashboard/sales/invoice/${row.original.documentId}`}
							>
								<DropdownMenuItem>View invoice</DropdownMenuItem>
							</Link>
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
								category from our server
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

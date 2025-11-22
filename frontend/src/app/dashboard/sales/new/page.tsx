"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeftIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";

const schema = z.object({
	customer_name: z.string().min(1, "Customer name is required"),
	invoice_number: z.string().min(1, "Invoice number is required"),
	customer_phone: z.string().min(1, "Customer phone is required"),
	customer_email: z.string().min(1, "Customer email is required"),
	date: z.coerce.date(),
	notes: z.string().optional(),
	products: z.array(
		z.object({
			productId: z.string().min(1),
			name: z.string().min(1),
			quantity: z.coerce.number().min(1),
			price: z.coerce.number().min(1),
			stock: z.coerce.number(),
		})
	),
});

const DISCOUNT_RATE = 0.1;
const TAX_RATE = 0.08;

const NewInvoicePage = () => {
	const router = useRouter();

	const form = useForm({
		resolver: zodResolver(schema),
		defaultValues: {
			invoice_number: "",
			customer_name: "",
			customer_email: "",
			customer_phone: "",
			products: [],
			date: new Date(),
			notes: "",
		},
	});

	const { fields, append, remove } = useFieldArray({
		control: form.control,
		name: "products",
	});

	const formatDateTimeLocal = (date) => {
		const pad = (n) => String(n).padStart(2, "0");
		const year = date.getFullYear();
		const month = pad(date.getMonth() + 1);
		const day = pad(date.getDate());
		const hours = pad(date.getHours());
		const minutes = pad(date.getMinutes());

		return `${year}-${month}-${day}T${hours}:${minutes}`;
	};

	const onSubmit = async (data) => {
		console.log(data);
	};

	return (
		<Form {...form}>
			<form
				onSubmit={form.handleSubmit(onSubmit)}
				className="w-full p-4 space-y-6"
			>
				<Card>
					<CardHeader>
						<CardTitle className="flex items-center">
							<Link href="/dashboard/sales">
								<ArrowLeftIcon className="mr-2" />
							</Link>
							Create new invoice
						</CardTitle>
					</CardHeader>
					<CardContent className="space-y-4">
						<Label className="mb-4 text-lg text-primary">Invoice details</Label>
						<div className="grid grid-cols-1 md:grid-cols-4 gap-4">
							<FormField
								control={form.control}
								name="invoice_number"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Invoice number</FormLabel>
										<FormControl>
											<Input placeholder="Invoice number" type="" {...field} />
										</FormControl>
									</FormItem>
								)}
							/>

							<FormField
								control={form.control}
								name="date"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Date & time</FormLabel>
										<FormControl>
											<Input
												placeholder="Date & time"
												type="datetime-local"
												{...field}
												className="w-fit"
												value={
													field.value
														? formatDateTimeLocal(new Date(field.value))
														: ""
												}
												onChange={(e) =>
													field.onChange(new Date(e.target.value))
												}
											/>
										</FormControl>
									</FormItem>
								)}
							/>
						</div>

						<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
							<FormField
								control={form.control}
								name="customer_name"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Customer name</FormLabel>
										<FormControl>
											<Input placeholder="Customer name" type="" {...field} />
										</FormControl>
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name="customer_email"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Customer email</FormLabel>
										<FormControl>
											<Input placeholder="Customer email" type="" {...field} />
										</FormControl>
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name="customer_phone"
								render={({ field }) => (
									<FormItem>
										<FormLabel>Customer phone</FormLabel>
										<FormControl>
											<Input placeholder="Customer phone" type="" {...field} />
										</FormControl>
									</FormItem>
								)}
							/>
						</div>

						<Separator />

						<Label className="mb-4 text-lg text-primary">Product details</Label>
						<div>
							<Label className="mb-2">Search Products</Label>
							<Input placeholder="Search by product name..." />
						</div>

						<Separator />

						<Label className="mb-4 text-lg text-primary">Invoice Summary</Label>
						<div className="grid grid-cols-1 md:grid-cols-6 gap-4">
							<div className="col-span-4">
								<FormField
									control={form.control}
									name="notes"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Notes</FormLabel>
											<FormControl className="h-36">
												<Textarea
													placeholder="Additional notes"
													{...field}
													rows={10}
												/>
											</FormControl>
										</FormItem>
									)}
								/>
							</div>

							<div className="col-span-2 flex flex-col justify-end space-y-2">
								<div className="flex justify-between">
									<span>Subtotal:</span>
									<span>${0}</span>
								</div>
								<div className="flex justify-between">
									<span>Discount (0%)</span>
									<span>${0}</span>
								</div>
								<div className="flex justify-between">
									<span>Tax (0%)</span>
									<span>${0}</span>
								</div>
								<div className="flex justify-between">
									<span>Total: </span>
									<span>${0}</span>
								</div>
								<div className="flex gap-2 w-fuu items-center">
									<Button type="submit">Submit Invoice</Button>
									<Button
										type="button"
										variant="outline"
										onClick={() => {
											router.push("/dashboard/sales");
										}}
									>
										Cancel
									</Button>
								</div>
							</div>
						</div>
					</CardContent>
				</Card>
			</form>
		</Form>
	);
};

export default NewInvoicePage;

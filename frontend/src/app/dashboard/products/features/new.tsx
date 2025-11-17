import { SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
	Form,
	FormControl,
	FormDescription,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import axiosInstance from "@/lib/axios";

const formSchema = z.object({
	name: z.string().min(1, "Name is Required"),
	description: z.string().optional(),
	price: z.coerce.number().gt(0, "Price is Required"),
	stock: z.coerce.number().gt(0, "Stock is required"),
	barcode: z.string().min(1),
});

const New = ({ item = null, onSuccess, isOpen }) => {
	const [loading, setLoading] = useState(false);

	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			name: "",
			description: "",
			price: 0,
			stock: 0,
			barcode: "",
		},
	});

	useEffect(() => {
		if (!isOpen) return;
		if (item) {
			form.reset({
				name: item.name || "",
				description: item.description || "",
				price: item.price || 0,
				stock: item.stock || 0,
				barcode: item.barcode || "",
			});
		} else {
			form.reset({
				name: "",
				description: "",
				price: 0,
				stock: 0,
				barcode: "",
			});
		}
	}, [item, isOpen]);

	async function onSubmit(values: z.infer<typeof formSchema>) {
		setLoading(true);
		if (item?.id) {
			await axiosInstance.put(`/api/products/${item?.documentId}`, {
				data: values,
			});
			toast.success("Product updated successfully");
		} else {
			await axiosInstance.post("/api/products", {
				data: values,
			});
			toast.success("Product created successfully");
		}

		if (onSuccess) onSuccess();
		setLoading(false);
	}
	return (
		<SheetContent>
			<SheetHeader>
				<SheetTitle>{item?.id ? "Edit" : "Add"} Product</SheetTitle>
			</SheetHeader>
			<Form {...form}>
				<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 px-6">
					<FormField
						control={form.control}
						name="name"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Name</FormLabel>
								<FormControl>
									<Input placeholder="Product name" type="text" {...field} />
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					<FormField
						control={form.control}
						name="price"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Price</FormLabel>
								<FormControl>
									<Input
										placeholder="Product price"
										step="0.01"
										type="number"
										{...field}
									/>
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					<FormField
						control={form.control}
						name="stock"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Stock</FormLabel>
								<FormControl>
									<Input placeholder="stock" type="number" {...field} />
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>

					<FormField
						control={form.control}
						name="barcode"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Barcode</FormLabel>
								<FormControl>
									<Input placeholder="barcode" type="text" {...field} />
								</FormControl>

								<FormMessage />
							</FormItem>
						)}
					/>

					<FormField
						control={form.control}
						name="description"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Description</FormLabel>
								<FormControl>
									<Textarea
										placeholder="description"
										className="resize-none"
										{...field}
									/>
								</FormControl>

								<FormMessage />
							</FormItem>
						)}
					/>
					<Button type="submit" disabled={loading}>
						{loading ? "Saving..." : "Save Changes"}
					</Button>
				</form>
			</Form>
		</SheetContent>
	);
};

export default New;

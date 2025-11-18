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

import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";

const formSchema = z.object({
	name: z.string().min(1, "Name is Required"),
	description: z.string().optional(),
	price: z.coerce.number().gt(0, "Price is Required"),
	stock: z.coerce.number().gt(0, "Stock is required"),
	barcode: z.string().min(1),
	category: z.string().min(1, "Category is Required"),
});

const New = ({ item = null, onSuccess, isOpen }) => {
	const [loading, setLoading] = useState(false);
	const [categories, setCategories] = useState([]);
	const [categoriesLoading, setCategoriesLoading] = useState(false);

	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			name: "",
			description: "",
			price: 0,
			stock: 0,
			barcode: "",
			category: "",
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
				category: item.category?.documentId || "",
			});
		} else {
			form.reset({
				name: "",
				description: "",
				price: 0,
				stock: 0,
				barcode: "",
				category: "",
			});
		}
	}, [item, isOpen]);

	useEffect(() => {
		const fetchCategories = async () => {
			setCategoriesLoading(true);
			try {
				const res = await axiosInstance.get("/api/categories");
				setCategories(res.data.data);
			} catch (err) {
				toast.error("Failed to load categories");
			} finally {
				setCategoriesLoading(false);
			}
		};

		if (isOpen) fetchCategories();
	}, [isOpen]);

	async function onSubmit(values: z.infer<typeof formSchema>) {
		setLoading(true);
		if (item?.id) {
			await axiosInstance.put(`/api/products/${item?.documentId}`, {
				data: {
					...values,
					category: values.category,
				},
			});
			toast.success("Product updated successfully");
		} else {
			await axiosInstance.post("/api/products", {
				data: {
					...values,
					category: values.category,
				},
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
						name="category"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Category</FormLabel>
								<FormControl>
									{categoriesLoading ? (
										<div className="flex items-center space-x-2 text-muted-foreground">
											<Loader2 className="animate-spin w-4 h-4 " />
											<span>Loading Categories...</span>
										</div>
									) : (
										<Select
											onValueChange={field.onChange}
											defaultValue={field.value}
										>
											<SelectTrigger className="w-full">
												<SelectValue placeholder="Select category" />
											</SelectTrigger>

											<SelectContent>
												{categories.map((cat) => (
													<SelectItem key={cat.id} value={cat.documentId}>
														{cat.name}
													</SelectItem>
												))}
											</SelectContent>
										</Select>
									)}
								</FormControl>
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

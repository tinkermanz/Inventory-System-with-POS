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
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import axiosInstance from "@/lib/axios";

const formSchema = z.object({
	name: z.string().min(1),
	description: z.string(),
});

const New = ({ item = null, onSuccess, isOpen }) => {
	const [loading, setLoading] = useState(false);

	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			name: "",
			description: "",
		},
	});

	useEffect(() => {
		if (!isOpen) return;
		if (item) {
			form.reset({
				name: item.name || "",
				description: item.description || "",
			});
		} else {
			form.reset({
				name: "",
				description: "",
			});
		}
	}, [item, isOpen]);

	async function onSubmit(values: z.infer<typeof formSchema>) {
		setLoading(true);
		if (item?.id) {
			await axiosInstance.put(`/api/categories/${item?.documentId}`, {
				data: values,
			});
		} else {
			await axiosInstance.post("/api/categories", {
				data: values,
			});
		}

		if (onSuccess) onSuccess();
		setLoading(false);
		toast.success("Category created successfully");
	}
	return (
		<SheetContent>
			<SheetHeader>
				<SheetTitle>{item?.id ? "Edit" : "Add"} category</SheetTitle>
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
									<Input placeholder="name" type="" {...field} />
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

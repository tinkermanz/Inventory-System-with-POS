"use client";

import { Button } from "@/components/ui/button";
import axiosInstance from "@/lib/axios";
import { ArrowLeftIcon } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const InvoicePrint = () => {
	const { id } = useParams();
	const router = useRouter();
	const printRef = useRef(null);
	const [invoice, setInvoice] = useState(null);

	useEffect(() => {
		const fetchInvoice = async () => {
			try {
				const res = await axiosInstance.get(
					`${process.env.NEXT_PUBLIC_STRAPI_URL}/api/sales/${id}?populate[products][populate][product][populate]=images`
				);
				setInvoice(res.data.data);
			} catch (err) {
				console.error(`Failed to fetch invoice`, err);
			}
		};

		fetchInvoice();
	}, [id]);

	const handlePrint = () => {
		window.print();
	};

	if (!invoice) {
		return (
			<div className="text-center text-gray-500 dark:text-gray-300">
				Loading...
			</div>
		);
	}

	return (
		<div className="p-4">
			<div className="flex items-center gap-4">
				<Button
					className="mb-4"
					variant="outline"
					onClick={() => router.push(`/dashboard/sales`)}
				>
					<ArrowLeftIcon />
					Back to Invoices
				</Button>
				<Button onClick={handlePrint} className="mb-4">
					Print Invoice
				</Button>
			</div>

			<div
				ref={printRef}
				className="bg-white text-black dark:bg-gray-900 dark:text-white p-8 rounded shadow max-w-3xl mx-auto print:block print:p-0 print:shadow-none print:max-w-full print:rounded-none print:bg-white print:text-black"
			>
				<h1 className="text-2xl font-bold mb-4">
					Invoice #{invoice.invoice_number}
				</h1>
				<p>
					<strong>Date: </strong>
					{new Date(invoice.date).toLocaleDateString()}
				</p>
				<p>
					<strong>Customer: </strong>
					{invoice.customer_name}
				</p>
				<p>
					<strong>Email: </strong>
					{invoice.customer_email}
				</p>
				<p>
					<strong>Phone: </strong>
					{invoice.customer_phone}
				</p>
				<hr className="my-4 border border-gray-300 dark:border-gray-700 mb-4" />

				<table className="w-full border border-gray-300 dark:border-gray-400 mb-4">
					<thead>
						<tr className="bg-gray-100 dark:bg-gray-800">
							<th className="border border-gray-300 dark:border-gray-700 p-2 text-left">
								Product
							</th>
							<th className="border border-gray-300 dark:border-gray-700 p-2 text-left">
								Price
							</th>
							<th className="border border-gray-300 dark:border-gray-700 p-2 text-left">
								Quantity
							</th>
							<th className="border border-gray-300 dark:border-gray-700 p-2 text-left">
								Amount
							</th>
						</tr>
					</thead>
					<tbody>
						{invoice.products.map((item) => {
							const product = item.product;
							const imageUrl =
								product?.images?.formates?.thumbnail?.url ||
								product?.images?.url;

							return (
								<tr key={item.id}>
									<td className="border border-gray-300 dark:border-gray-700 p-2">
										<div className="flex items-center gap-2">
											{imageUrl && (
												<img
													src={`${process.env.NEXT_PUBLIC_STRAPI_URL}${imageUrl}`}
													alt={product.name}
													className="w-10 h-10 object-cover"
												/>
											)}
											<span>{product.name}</span>
										</div>
									</td>
									<td className="border border-gray-300 dark:border-gray-700 p-2">
										${item.price.toFixed(2)}
									</td>
									<td className="border border-gray-300 dark:border-gray-700 p-2">
										${item.quantity}
									</td>
									<td className="border border-gray-300 dark:border-gray-700 p-2">
										${item.price * item.quantity}
									</td>
								</tr>
							);
						})}
					</tbody>
				</table>

				<div className="text-right">
					<p>
						<strong>Subtotal: </strong>${invoice.subtotal?.toFixed(2)}
					</p>
					<p>
						<strong>Discount: </strong>${invoice.discount_amount?.toFixed(2)}
					</p>
					<p>
						<strong>Tax: </strong>${invoice.tax_amount?.toFixed(2)}
					</p>
					<p className="text-xl font-bold mt-2">
						<strong>Total:</strong> {invoice.total?.toFixed(2)}
					</p>
				</div>
				{invoice.notes && (
					<div className="mt-4">
						<p>
							<strong>Notes:</strong>
						</p>
						<p className="italic">{invoice.notes}</p>
					</div>
				)}
			</div>
		</div>
	);
};

export default InvoicePrint;

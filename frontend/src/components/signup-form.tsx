"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import {
	Field,
	FieldDescription,
	FieldGroup,
	FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Link } from "lucide-react";
import { FormEvent, useState } from "react";
import { toast } from "sonner";
import axios from "axios";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export function SignupForm({
	className,
	...props
}: React.ComponentProps<"div">) {
	const router = useRouter();
	const [loading, setLoading] = useState(false);
	const [formData, setFormData] = useState({
		email: "",
		password: "",
		confirmPassword: "",
		lastName: "",
		firstName: "",
	});

	const handleChange = (e: FormEvent) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
	};

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault();
		setLoading(true);
		if (formData.confirmPassword !== formData.password) return;
		console.log(formData);

		try {
			// Register with  only email/password
			const res = await axios.post(
				`${process.env.NEXT_PUBLIC_STRAPI_URL}/api/auth/local/register`,
				{
					username: formData.firstName,
					email: formData.email,
					password: formData.password,
				}
			);

			const jwt = res.data.jwt;
			const userId = res.data.user.id;

			// update the user with firstName and lastName
			await axios.put(
				`${process.env.NEXT_PUBLIC_STRAPI_URL}/api/users/${userId}`,
				{
					firstName: formData.firstName,
					lastName: formData.lastName,
				},
				{
					headers: {
						Authorization: `Bearer ${jwt}`,
					},
				}
			);

			// Signing in the User

			const signInRes = await signIn("credentials", {
				redirect: false,
				email: formData.email,
				password: formData.password,
			});

			if (!signInRes?.error) {
				router.replace("/dashboard");
			} else {
				toast.error("Login failed after Registration. Please Try again!");
			}
		} catch (error) {
			toast.error(
				error?.response?.data?.error?.message ||
					"Registration failed. Try again."
			);
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className={cn("flex flex-col gap-6", className)} {...props}>
			<Card>
				<CardHeader className="text-center">
					<CardTitle className="text-xl">Create your account</CardTitle>
					<CardDescription>
						Enter your email below to create your account
					</CardDescription>
				</CardHeader>
				<CardContent>
					<form onSubmit={handleSubmit}>
						<FieldGroup>
							<Field>
								<FieldLabel htmlFor="name">First Name</FieldLabel>
								<Input
									id="firstName"
									onChange={handleChange}
									value={formData.firstName}
									type="text"
									name="firstName"
									placeholder="John"
									required
								/>
							</Field>
							<Field>
								<FieldLabel htmlFor="lastName">Last Name</FieldLabel>
								<Input
									id="lastName"
									name="lastName"
									onChange={handleChange}
									value={formData.lastName}
									type="text"
									placeholder="Doe"
									required
								/>
							</Field>
							<Field>
								<FieldLabel htmlFor="email">Email</FieldLabel>
								<Input
									id="email"
									type="email"
									name="email"
									onChange={handleChange}
									value={formData.email}
									placeholder="m@example.com"
									required
								/>
							</Field>
							<Field>
								<Field className="grid grid-cols-1 gap-4">
									<Field>
										<FieldLabel htmlFor="password">Password</FieldLabel>
										<Input
											id="password"
											name="password"
											onChange={handleChange}
											value={formData.password}
											type="password"
											required
										/>
									</Field>
									<Field>
										<FieldLabel htmlFor="confirm-password">
											Confirm Password
										</FieldLabel>
										<Input
											id="confirm-password"
											name="confirmPassword"
											onChange={handleChange}
											value={formData.confirmPassword}
											type="password"
											required
										/>
									</Field>
								</Field>
								<FieldDescription>
									Must be at least 8 characters long.
								</FieldDescription>
							</Field>
							<Field>
								<Button type="submit" disabled={loading}>
									{loading ? "Registering..." : "Register"}
								</Button>
								<FieldDescription className="text-center">
									Already have an account? <Link href="/login">Log in</Link>
								</FieldDescription>
							</Field>
						</FieldGroup>
					</form>
				</CardContent>
			</Card>
			<FieldDescription className="px-6 text-center">
				By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
				and <a href="#">Privacy Policy</a>.
			</FieldDescription>
		</div>
	);
}

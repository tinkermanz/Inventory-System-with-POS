import NextAuth, { User } from "next-auth";
import Credentials from "next-auth/providers/credentials";

interface CustomUser extends User {
	jwt?: string;
	id: string; // Assuming id is always present
	firstName?: string;
	lastName?: string;
}

const handler = NextAuth({
	providers: [
		Credentials({
			name: "Strapi",
			credentials: {
				email: { label: "Email", type: "email" },
				password: { label: "Password", type: "password" },
			},
			async authorize(credentials) {
				const res = await fetch(
					`${process.env.NEXT_PUBLIC_STRAPI_URL}/api/auth/local`,
					{
						method: "POST",
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify({
							identifier: credentials?.email,
							password: credentials?.password,
						}),
					}
				);

				const data = await res.json();

				if (!res.ok || !data.jwt) {
					throw new Error(data.error?.message || "Login Failed");
				}

				return {
					id: data.user.id,
					name: data.user.username,
					email: data.user.email,
					jwt: data.jwt,
					firstName: data.user.firstName,
					lastName: data.user.lastName,
				};
			},
		}),
	],
	callbacks: {
		async jwt({ token, user }) {
			if (user) {
				/* token.jwt = user.jwt;
				token.id = user.id;
				token.firstName = user.firstName;
				token.lastName = user.lastName; */
				const customUser = user as CustomUser;
				token.jwt = customUser.jwt;
				token.id = customUser.id;
				token.firstName = customUser.firstName;
				token.lastName = customUser.lastName;
			}
			return token;
		},
		async session({ session, token }) {
			if (session.user) {
				const user: any = session.user;
				user.id = token.id;
				user.firstName = token.firstName;
				user.lastName = token.lastName;
				(session as any).jwt = token.jwt;
			}
			return session;
		},
	},
	pages: {
		signIn: "/login",
	},
	secret: process.env.NEXT_PUBLIC_NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };

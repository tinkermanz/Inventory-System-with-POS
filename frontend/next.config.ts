import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	/* config options here */
	typescript: {
		ignoreBuildErrors: true,
	},
	eslint: {
		ignoreDuringBuilds: true,
	},
	images: {
		remotePatterns: [
			new URL("http://localhost:8080/**"),
			new URL("https://inventory-system-with-pos.onrender.com/**"),
		],
	},
};

export default nextConfig;

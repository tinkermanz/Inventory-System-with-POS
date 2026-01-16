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
			new URL("https://harmonious-happiness-97ac89a0ad.strapiapp.com/**"),
		],
	},
};

export default nextConfig;

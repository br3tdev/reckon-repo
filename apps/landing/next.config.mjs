/** @type {import('next').NextConfig} */
const nextConfig = {
	transpilePackages: ['@workspace/ui'],
	images: {
		remotePatterns: [new URL('https://blocks.mvp-subha.me/assets/earth.webp')],
	},
};

export default nextConfig;

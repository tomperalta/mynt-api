/** @type {import('next').NextConfig} */

const nextConfig = {
	reactStrictMode: true,
	async header() {
		return [
			{
				source: "/api/match",
				headers: [
					{
						key: "Access-Control-Allow-Origin",
						value: "http://localhost:8001",
					},
				],
			},
		]
	},
}

module.exports = nextConfig

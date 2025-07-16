/** @type {import('next').NextConfig} */
export default {
	output: "export",
	experimental: {
		optimizePackageImports: [
			"@mantine/core",
			"@mantine/hooks",
			"@tabler/icons-react",
		],
	},
};

import "./globals.css";

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" className="dark">
			<title>Parsify</title>
			<body className="bg-gray-900">{children}</body>
		</html>
	);
}

"use client";

import { useOnWindowFocusChanged } from "@/lib/hooks/useOnWindowFocusChanged";
import { MantineProvider } from "@mantine/core";
import { ReactNode, useState } from "react";

type Props = {
	children: ReactNode;
};

export default function Providers({ children }: Props) {
	const [isWindowFocused, setIsWindowFocused] = useState(true);

	useOnWindowFocusChanged(setIsWindowFocused);

	return (
		<body data-focused={isWindowFocused}>
			<MantineProvider defaultColorScheme="dark">{children}</MantineProvider>
		</body>
	);
}

"use client";

import Image from "next/image";

export default function LoadingScreen() {
	return (
		<Image
			alt="Loading…"
			src="logo.svg"
			width={150}
			height={150}
			priority={true}
		/>
	);
}

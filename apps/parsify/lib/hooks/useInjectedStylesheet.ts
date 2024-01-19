import { useEffect, useRef } from "react";

export default function useInjectedStylesheet() {
	const injectedStylesheetRef = useRef<HTMLStyleElement | null>(null);

	useEffect(() => {
		const stylesheet = document.createElement("style");

		document.head.appendChild(stylesheet);
		injectedStylesheetRef.current = stylesheet;
	}, []);

	return injectedStylesheetRef.current as HTMLStyleElement;
}

import { useCallback, useEffect } from "react";

export function useOnWindowFocusChanged(
	callback: (isFocused: boolean) => void,
) {
	const memoCallback = useCallback(callback, []);

	useEffect(() => {
		const listener = async () => {
			const { appWindow } = await import("@tauri-apps/api/window");

			return appWindow.onFocusChanged(({ payload: isFocused }) => {
				memoCallback(isFocused);
			});
		};

		const unsubscribe = listener();

		return () => {
			unsubscribe.then((proceed) => proceed());
		};
	}, [memoCallback]);
}

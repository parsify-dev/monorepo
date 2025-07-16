import debounce from "lodash.debounce";
import { useCallback, useEffect } from "react";

export function useOnMenuClicked(callback: (payload: string) => void) {
	const memoCallback = useCallback(debounce(callback, 50), []);

	useEffect(() => {
		const listener = async () => {
			const { appWindow } = await import("@tauri-apps/api/window");

			return appWindow.onMenuClicked(({ payload }) => {
				memoCallback(payload);
			});
		};

		const unsubscribe = listener();

		return () => {
			unsubscribe.then((proceed) => proceed());
		};
	}, [memoCallback]);
}

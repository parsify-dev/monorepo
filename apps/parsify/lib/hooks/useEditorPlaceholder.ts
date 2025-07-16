import classes from "../../components/editor.module.css";

import { useEffect } from "react";

export function useEditorPlaceholder(
	path?: string,
	isMounted?: boolean,
	isEmpty?: boolean,
) {
	useEffect(() => {
		const placeholder = document.getElementById("placeholder");

		if (!placeholder) {
			const placeholder = document.createElement("span");

			placeholder.textContent = "Enter an expression to get started…";
			placeholder.className = classes.placeholder;
			placeholder.id = "placeholder";

			const container = document.querySelector(".view-lines");

			if (container) {
				setTimeout(() => {
					container.appendChild(placeholder);
				});
			}

			return;
		}
	}, [path, isMounted]);

	useEffect(() => {
		setTimeout(() => {
			const placeholder = document.getElementById("placeholder");

			if (!placeholder) {
				return;
			}

			placeholder.style.display = isEmpty ? "block" : "none";
		});
	}, [path, isEmpty]);
}

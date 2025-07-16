import { type editor as MonacoEditorType } from "monaco-editor";
import { useOnMenuClicked } from "./useOnMenuClicked";
import { MutableRefObject } from "react";

export function useFileActions(
	editorRef: MutableRefObject<MonacoEditorType.IEditor | null>,
) {
	useOnMenuClicked(async (menuId) => {
		async function saveWithPrompt() {
			const editor = editorRef.current;

			if (!editor) {
				return;
			}

			const model = editor.getModel() as MonacoEditorType.ITextModel;

			if (!model) {
				return;
			}

			const { save } = await import("@tauri-apps/api/dialog");

			const filePath = await save({
				filters: [
					{
						name: "Parsify File Format",
						extensions: ["prsf"],
					},
				],
				title: "Select the location where your file should be saved.",
			});

			if (!filePath) {
				return;
			}

			const { writeFile } = await import("@tauri-apps/api/fs");

			await writeFile(
				filePath,
				JSON.stringify({
					content: model.getLinesContent(),
					state: editor.saveViewState(),
				}),
			);
		}

		switch (menuId) {
			case "save-as":
				await saveWithPrompt();
				break;
			default:
				break;
		}
	});
}

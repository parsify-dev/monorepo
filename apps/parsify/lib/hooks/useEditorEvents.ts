import { EditorProps, Monaco } from "@monaco-editor/react";
import { type editor as MonacoEditorType } from "monaco-editor";
import { MutableRefObject, useCallback, useRef, useState } from "react";
import registerMonacoLanguageAndTheme from "../registerMonacoLanguageAndTheme";

type EditorEvents = [
	Pick<EditorProps, "beforeMount" | "onMount"> & {
		onChange: (value: string | undefined) => void;
	},
	{
		isMounted: boolean;
		isEmpty: boolean;
		decoratedLines: number[];
	},
];

export function useEditorEvents(
	editorRef: MutableRefObject<MonacoEditorType.IEditor | null>,
): EditorEvents {
	const [isMounted, setIsMounted] = useState(false);
	const [isEmpty, setIsEmpty] = useState(true);
	const [decoratedLines, setDecoratedLines] = useState<number[]>([]);

	const handleEditorWillMount = useCallback((monaco: Monaco) => {
		registerMonacoLanguageAndTheme(monaco);

		setIsMounted(true);
	}, []);

	const handleEditorDidMount = useCallback(
		(editor: MonacoEditorType.IEditor) => {
			editor.focus();
			editorRef.current = editor;
		},
		[editorRef],
	);

	const handleEditorChange = useCallback(
		(value: string | undefined) => {
			setIsEmpty(value === "");

			const editor = editorRef.current;

			if (!editor) {
				return;
			}

			const model = editor.getModel() as MonacoEditorType.ITextModel;
			const linesToDecorate = model
				.getLinesContent()
				.flatMap((content, index) => {
					if (content.trim() === "") {
						return [];
					}

					return index + 1;
				});

			setDecoratedLines(linesToDecorate);
		},
		[editorRef],
	);

	return [
		{
			beforeMount: handleEditorWillMount,
			onMount: handleEditorDidMount,
			onChange: handleEditorChange,
		},
		{ isMounted, isEmpty, decoratedLines },
	];
}

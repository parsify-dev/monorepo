"use client";

import useInjectedStylesheet from "@/lib/hooks/useInjectedStylesheet";
import registerMonacoLanguageAndTheme from "@/lib/registerMonacoLanguageAndTheme";
import Editor, { Monaco, loader } from "@monaco-editor/react";
import { Evaluator, isBigNumber } from "karajan";
import { type editor as MonacoEditorType } from "monaco-editor";
import { useEffect, useRef, useState } from "react";
import LoadingScreen from "./LoadingScreen";

loader.config({
	paths: { vs: "vs" },
	"vs/nls": {
		availableLanguages: {},
	},
});

const evaluator = Evaluator.initialize();

export default function TextEditor() {
	const editorRef = useRef<MonacoEditorType.IEditor | null>(null);
	const [decoratedLines, setDecoratedLines] = useState<number[]>([]);
	const stylesheet = useInjectedStylesheet();
	const [deltaDecorations, setDeltaDecorations] = useState<string[]>([]);

	function handleEditorWillMount(monaco: Monaco) {
		registerMonacoLanguageAndTheme(monaco);
	}

	function handleEditorDidMount(editor: MonacoEditorType.IEditor) {
		editor.focus();
		editorRef.current = editor;
	}

	function handleEditorChange(
		_value: string | undefined,
		event: MonacoEditorType.IModelContentChangedEvent,
	) {
		const { isEolChange, isFlush } = event;

		if (isEolChange || isFlush) {
			return;
		}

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
	}

	useEffect(() => {
		const editor = editorRef.current;

		if (!editor) {
			return;
		}

		const model = editor.getModel() as MonacoEditorType.ITextModel;

		const decorations = decoratedLines.flatMap((line) => {
			const className = `inline-result-${line}`;

			const contentRegExp = new RegExp(
				`\.${className}\:\:after\{content\:'(?<content>.+)';.+\}`,
			);
			const match = contentRegExp.exec(stylesheet.innerText);

			const content = model.getLineContent(line);
			let result = "";

			try {
				result = evaluator.evaluate(content)[0] ?? "";

				if (isBigNumber(result)) {
					result = result.toString();
				}
			} catch {}

			if (match?.groups && "content" in match.groups) {
				const previousContent = match.groups.content;

				if (previousContent !== result) {
					stylesheet.innerText = stylesheet.innerText.replace(
						match[0],
						`.${className}::after{content:'${result}';margin-left:2em;color:#999999;}`,
					);
				}
			} else {
				stylesheet.innerText += `.${className}::after{content:'${result}';margin-left:2em;color:#999999;}`;
			}

			return {
				range: {
					startLineNumber: line,
					endLineNumber: line,
					startColumn: 0,
					endColumn: 0,
				},
				options: {
					afterContentClassName: className,
					isWholeLine: true,
					stickiness: 3,
				},
			};
		});

		setDeltaDecorations(model.deltaDecorations(deltaDecorations, decorations));
	}, [decoratedLines, stylesheet]);

	return (
		<Editor
			defaultLanguage="parsify"
			theme="parsify"
			height="100vh"
			options={{
				minimap: { enabled: false },
				lineNumbers: "off",
				lineDecorationsWidth: 10,
				lineNumbersMinChars: 0,
				renderLineHighlight: "none",
				selectionHighlight: false,
				roundedSelection: false,
				occurrencesHighlight: "off",
				find: {
					addExtraSpaceOnTop: false,
					autoFindInSelection: "never",
					seedSearchStringFromSelection: "never",
				},
				overviewRulerLanes: 0,
				overviewRulerBorder: false,
				hideCursorInOverviewRuler: true,
				fontSize: 16,
				folding: false,
				padding: { top: 10, bottom: 10 },
				scrollBeyondLastLine: false,
			}}
			loading={<LoadingScreen />}
			beforeMount={handleEditorWillMount}
			onMount={handleEditorDidMount}
			onChange={handleEditorChange}
		/>
	);
}

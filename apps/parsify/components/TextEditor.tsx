"use client";

import { useEditorEvents } from "@/lib/hooks/useEditorEvents";
import { useEditorPlaceholder } from "@/lib/hooks/useEditorPlaceholder";
import { useFileActions } from "@/lib/hooks/useFileActions";
import Editor, { loader } from "@monaco-editor/react";
import { Evaluator, isBigNumber } from "karajan";
import { type editor as MonacoEditorType } from "monaco-editor";
import { useEffect, useRef } from "react";
import LoadingScreen from "./LoadingScreen";

loader.config({
	paths: { vs: "vs" },
	"vs/nls": {
		availableLanguages: {},
	},
});

const evaluator = Evaluator.initialize();

type Props = {
	path?: string;
};

export default function TextEditor({ path }: Props) {
	const editorRef = useRef<MonacoEditorType.IEditor | null>(null);
	const injectedStylesheetRef = useRef<HTMLStyleElement | null>(null);
	const deltaDecorationsRef = useRef<Map<string, string[]>>(new Map());

	const [handlers, { isMounted, isEmpty, decoratedLines }] =
		useEditorEvents(editorRef);

	useEffect(() => {
		const editor = editorRef.current;
		const stylesheet = injectedStylesheetRef.current;

		if (!editor || !stylesheet) {
			return;
		}

		const model = editor.getModel() as MonacoEditorType.ITextModel;

		const decorations = decoratedLines.map((line) => {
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

		const { id } = model;

		deltaDecorationsRef.current.set(
			id,
			model.deltaDecorations(
				deltaDecorationsRef.current.get(id) ?? [],
				decorations,
			),
		);
	}, [decoratedLines]);

	useEffect(() => {
		const editor = editorRef.current;

		if (!editor) {
			return;
		}

		const model = editor.getModel() as MonacoEditorType.ITextModel;
		const value = model.getValue();

		handlers.onChange(value);
	}, [path, editorRef]);

	useEditorPlaceholder(path, isMounted, isEmpty);
	useFileActions(editorRef);

	return (
		<>
			<Editor
				defaultLanguage="parsify"
				theme="parsify"
				height="calc(100vh - 28px)"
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
				path={path}
				{...handlers}
			/>
			<style ref={injectedStylesheetRef} />
		</>
	);
}

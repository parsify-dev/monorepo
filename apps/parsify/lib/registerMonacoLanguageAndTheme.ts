import { type Monaco } from "@monaco-editor/react";

const KEYWORDS = ["to", "as", "in", "into"];

export default function registerMonacoLanguageAndTheme(monaco: Monaco) {
	monaco.languages.register({ id: "parsify" });

	monaco.languages.setMonarchTokensProvider("parsify", {
		keywords: KEYWORDS,
		tokenizer: {
			root: [
				[/.*: /, "label"],
				[
					"@?[a-zA-Z][w$]*",
					{
						cases: {
							"@keywords": "keyword",
							"@default": "variable",
						},
					},
				],
				[/((\/{2}|#).*)/, "comment"],
			],
		},
	});

	monaco.editor.defineTheme("parsify", {
		base: "vs-dark",
		inherit: true,
		colors: {
			"editor.background": "#171717",
			"editor.wordHighlightBackground": "#ff000000",
		},
		rules: [
			{ token: "keyword", foreground: "#d4d4d4" },
			{ token: "variable", foreground: "#38bdf8" },
			{ token: "comment", foreground: "#737373" },
			{ token: "label", foreground: "#fcd34d" },
		],
	});
}

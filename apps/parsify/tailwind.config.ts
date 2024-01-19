import { type Config } from "tailwindcss";
import colors from "tailwindcss/colors";

export default {
	darkMode: "class",
	content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}"],
	prefix: "",
	theme: {
		colors: {
			gray: colors.neutral,
		},
	},
} satisfies Config;

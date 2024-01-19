import { api } from "./preload";

declare global {
	interface Window {
		parsify: typeof api;
	}
}

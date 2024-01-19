import { dirname as nodeDirname } from "node:path";
import { fileURLToPath } from "node:url";

// @ts-ignore
export const dirname = nodeDirname(fileURLToPath(import.meta.url));

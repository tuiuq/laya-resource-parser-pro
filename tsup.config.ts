import { aliasesPlugin } from "./scripts/aliasesPlugin.ts"
import { defineConfig, type Options } from "tsup"

export default defineConfig({
	entry: ["src/index.ts"],
	format: ["cjs"],
	target: "node18",
	clean: true,
	dts: true,
	splitting: false,
	bundle: true,
	skipNodeModulesBundle: true,
	async esbuildOptions(options) {
		options.alias = await aliasesPlugin();
	}
} as Options)

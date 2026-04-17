import { defineConfig } from "tsup"

export default defineConfig({
	entry: ["src/index.ts"],
	format: ["cjs"],
	target: "node18",
	clean: true,
	dts: true,
	splitting: false,
	bundle: true,
	skipNodeModulesBundle: true
})

import { readFile } from "node:fs/promises"
import { join } from "node:path"

async function loadTsconfig(
	tsconfigPath: string = join(process.cwd(), "tsconfig.json")
) {
	const tsconfig = JSON.parse(await readFile(tsconfigPath, "utf-8"))
	return tsconfig;
}

function removeWildcard(str: string) {
	return str.replace(/\/\*$/, "")
}

export async function aliasesPlugin(
	tsconfigPath: string = join(process.cwd(), "tsconfig.json")
) {
	const tsconfig = await loadTsconfig(tsconfigPath)
	const paths: Record<string, string[]> = tsconfig.compilerOptions?.paths ?? {};
	const aliases: Record<string, string> = Object.fromEntries(
		Object.entries<string[]>(paths).map(([k, v]): [string, string] => {
			return [
				removeWildcard(k),
				removeWildcard(v[0] as string)
			]
		})
	)

	return aliases
}

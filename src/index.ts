import { Command } from "commander"
import { version } from "../package.json"

async function main() {
	const program = new Command();

	program
		.name("laya-resource-parser")
		.alias("lr")
		.version(version, "-V, --version")
		.description("Laya资源解析器 - 解析Laya项目中的资源依赖关系")


	if (process.argv.length <= 2) {
		program.help();
	}

	await program.parseAsync(process.argv);
}

main().catch(error => {
	console.error("An error occurred:", error)
})

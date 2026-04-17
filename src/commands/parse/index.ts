import { parsePositiveInteger } from "@/utils/parseOptions";
import type { Command } from "commander";
import { join } from "node:path";

export async function setupParseCommand(program: Command) {
	program
		.command("parse")
		.alias("p")
		.description("解析资源")
		.option("-b, --base <path>", "基础路径(默认当前目录下的src目录)", join(process.cwd(), "src"))
		.requiredOption(
			"-r, --remote <url>",
			"远程资源基础URI",
			(value: string) => {
				if (value.trim() === "") {
					throw new Error("远程资源基础URI不能为空")
				}
				try {
					const url = new URL(value);
					if (url.protocol !== "http:" && url.protocol !== "https:") {
						throw new Error("远程资源基础URI必须是http或https协议")
					}
					return value;
				} catch {
					throw new Error("远程资源基础URI格式错误")
				}
			}
		)
		.option<number>("-c, --concurrency <concurrency>", "并发数处理", parsePositiveInteger, 5)
		.option<number>("--timeout <ms>", "请求超时时间(毫秒)", parsePositiveInteger, 30 * 1000)
		.option<number>("--retry <count>", "重试次数", parsePositiveInteger, 3)
		.action((options) => {
			console.log(options);
		})
}

export function parsePositiveInteger(value: string, _: number): number {
	const num = parseInt(value, 10);

	if (isNaN(num) || num <= 0) {
		console.error("错误: 参数必须是正整数");
		process.exit(1);
	}

	return num;
}

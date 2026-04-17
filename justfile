ROOT := `git rev-parse --show-toplevel`
BIN := join(ROOT, "node_modules", ".bin")

dev:
	{{BIN}}/tsup --watch --sourcemap

build:
	{{BIN}}/tsup --minify

ai-commit:
	ac g

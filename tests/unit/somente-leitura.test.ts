import { describe, expect, test } from "bun:test";
import { isReadOnly, READ_ONLY_ENV } from "../../src/config.js";

describe("CFG-03 modo somente leitura", () => {
	test.each(["1", "true", "sim", " SIM "])("liga com %p", (value) => {
		expect(isReadOnly({ [READ_ONLY_ENV]: value })).toBe(true);
	});

	test.each([undefined, "", "0", "false", "nao"])("fica desligado com %p", (value) => {
		expect(isReadOnly({ [READ_ONLY_ENV]: value })).toBe(false);
	});
});

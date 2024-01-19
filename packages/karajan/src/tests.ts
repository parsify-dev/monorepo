import assert from "node:assert";
import test from "node:test";
import { bignumber } from "mathjs";
import { Evaluator } from "./evaluator.js";

const assertions = {
	// Basic arithmetic
	"2 + 2": bignumber(4),
	"2 - 2": bignumber(0),
	"2 * 3": bignumber(6),
	"4 / 2": bignumber(2),

	// Mixed arithmetic
	"2 + 2 - 1": bignumber(3),
	"2 - 4 + 2": bignumber(0),
	"2 * 3 - 5": bignumber(1),
	"4 / 2 + 1": bignumber(3),

	// Parentheses
	"(2 + 3) * 2": bignumber(10),
	"10 / (3 + 2)": bignumber(2),
	"(2 * (5 + 1)) / 2": bignumber(6),

	// Exponents
	"2^3": bignumber(8),
	"(2 + 3)^2 * 10": bignumber(250),

	// Modulo
	"2 % 2": bignumber(0),
	"2 % 3": bignumber(2),

	// Percentage calculations
	"200 + 25%": bignumber(250),
	"10 - 5%": bignumber(9.5),

	// Variables
	"x = 5": bignumber(5),
	"x + 2": bignumber(7),
	"x = x + 3": bignumber(8),
	"x^2": bignumber(64),
};

const evaluator = Evaluator.initialize();
const result = evaluator.evaluate(Object.keys(assertions).join("\n"));

test("kitchen sink", (t) => {
	assert.deepStrictEqual(result, Object.values(assertions));
});

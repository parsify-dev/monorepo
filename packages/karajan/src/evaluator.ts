import { KarajanLexer } from "./lexer.js";
import { KarajanParser } from "./parser.js";
import { tokens } from "./tokens.js";
import { isDefined } from "./utils.js";
import { ExpressionVisitor } from "./visitor.js";

export class Evaluator {
	private static instance: Evaluator;

	#parser: KarajanParser;
	#visitor: ExpressionVisitor;

	private constructor() {
		this.#parser = new KarajanParser(tokens);
		this.#visitor = new ExpressionVisitor();
	}

	public static initialize(): Evaluator {
		if (!Evaluator.instance) {
			Evaluator.instance = new Evaluator();
		}

		return Evaluator.instance;
	}

	evaluate(input: string) {
		const lexingResult = KarajanLexer.tokenize(input);

		this.#parser.input = lexingResult.tokens;

		const cst = this.#parser.expression();
		const errors = this.#parser.errors;

		if (errors.length > 0) {
			throw new Error(errors.map((error) => error.message).join("\n"));
		}

		const result = this.#visitor.visit(cst);

		if (Array.isArray(result)) {
			return result.filter(isDefined);
		}

		return [result];
	}
}

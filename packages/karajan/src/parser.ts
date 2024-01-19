import { CstParser } from "chevrotain";
import {
	AbsFunction,
	AdditionOperator,
	CbrtFunction,
	CeilFunction,
	CommaSign,
	Constant,
	CubeFunction,
	EqualSign,
	ExpFunction,
	ExponentiationSign,
	FloorFunction,
	GcdFunction,
	HypotFunction,
	Identifier,
	LcmFunction,
	LeftParenthesis,
	Log2Function,
	Log10Function,
	LogFunction,
	MultiplicationOperator,
	NthRootFunction,
	NumberLiteral,
	PercentSign,
	PowFunction,
	RightParenthesis,
	RoundFunction,
	SqrtFunction,
	SquareFunction,
	Unit,
} from "./tokens.js";

export class KarajanParser extends CstParser {
	constructor(...args: ConstructorParameters<typeof CstParser>) {
		super(...args);
		this.performSelfAnalysis();
	}

	public expression = this.RULE("expression", () => {
		this.MANY(() => {
			this.SUBRULE(this.additionExpression);
		});
	});

	public additionExpression = this.RULE("additionExpression", () => {
		this.OPTION1(() => {
			this.OPTION2(() => this.CONSUME(Constant));
			this.CONSUME(Identifier);
			this.CONSUME(EqualSign);
		});
		this.SUBRULE(this.multiplicationExpression, { LABEL: "lhs" });
		this.MANY(() => {
			this.CONSUME(AdditionOperator);
			this.SUBRULE2(this.multiplicationExpression, { LABEL: "rhs" });
		});
	});

	public multiplicationExpression = this.RULE(
		"multiplicationExpression",
		() => {
			this.SUBRULE(this.exponentiationExpression, { LABEL: "lhs" });
			this.MANY(() => {
				this.CONSUME(MultiplicationOperator);
				this.SUBRULE2(this.exponentiationExpression, { LABEL: "rhs" });
			});
		},
	);

	public exponentiationExpression = this.RULE(
		"exponentiationExpression",
		() => {
			this.SUBRULE(this.atomicExpression, { LABEL: "lhs" });
			this.MANY(() => {
				this.CONSUME(ExponentiationSign);
				this.SUBRULE2(this.atomicExpression, { LABEL: "rhs" });
			});
		},
	);

	public atomicExpression = this.RULE("atomicExpression", () => {
		this.OR([
			{ ALT: () => this.SUBRULE(this.parenthesisExpression) },
			{
				ALT: () => {
					this.CONSUME(NumberLiteral);
					this.OPTION(() => {
						this.OR2([
							{ ALT: () => this.CONSUME(PercentSign) },
							{ ALT: () => this.CONSUME(Unit) },
						]);
					});
				},
			},
			{ ALT: () => this.SUBRULE(this.absFunction) },
			{ ALT: () => this.SUBRULE(this.cbrtFunction) },
			{ ALT: () => this.SUBRULE(this.ceilFunction) },
			{ ALT: () => this.SUBRULE(this.cubeFunction) },
			{ ALT: () => this.SUBRULE(this.expFunction) },
			{ ALT: () => this.SUBRULE(this.floorFunction) },
			{ ALT: () => this.SUBRULE(this.gcdFunction) },
			{ ALT: () => this.SUBRULE(this.hypotFunction) },
			{ ALT: () => this.SUBRULE(this.lcmFunction) },
			{ ALT: () => this.SUBRULE(this.logFunction) },
			{ ALT: () => this.SUBRULE(this.log10Function) },
			{ ALT: () => this.SUBRULE(this.log2Function) },
			{ ALT: () => this.SUBRULE(this.nthRootFunction) },
			{ ALT: () => this.SUBRULE(this.powFunction) },
			{ ALT: () => this.SUBRULE(this.roundFunction) },
			{ ALT: () => this.SUBRULE(this.sqrtFunction) },
			{ ALT: () => this.SUBRULE(this.squareFunction) },
			{ ALT: () => this.CONSUME(Identifier) },
		]);
	});

	public parenthesisExpression = this.RULE("parenthesisExpression", () => {
		this.CONSUME(LeftParenthesis);
		this.SUBRULE(this.expression);
		this.CONSUME(RightParenthesis);
	});

	public absFunction = this.RULE("absFunction", () => {
		this.CONSUME(AbsFunction);
		this.CONSUME(LeftParenthesis);
		this.SUBRULE(this.expression, { LABEL: "x" });
		this.CONSUME(RightParenthesis);
	});

	public cbrtFunction = this.RULE("cbrtFunction", () => {
		this.CONSUME(CbrtFunction);
		this.CONSUME(LeftParenthesis);
		this.SUBRULE(this.expression, { LABEL: "x" });
		this.CONSUME(RightParenthesis);
	});

	public ceilFunction = this.RULE("ceilFunction", () => {
		this.CONSUME(CeilFunction);
		this.CONSUME(LeftParenthesis);
		this.SUBRULE(this.expression, { LABEL: "x" });
		this.OPTION(() => {
			this.CONSUME(CommaSign);
			this.SUBRULE2(this.expression, { LABEL: "n" });
		});
		this.CONSUME(RightParenthesis);
	});

	public cubeFunction = this.RULE("cubeFunction", () => {
		this.CONSUME(CubeFunction);
		this.CONSUME(LeftParenthesis);
		this.SUBRULE(this.expression, { LABEL: "x" });
		this.CONSUME(RightParenthesis);
	});

	public expFunction = this.RULE("expFunction", () => {
		this.CONSUME(ExpFunction);
		this.CONSUME(LeftParenthesis);
		this.SUBRULE(this.expression, { LABEL: "x" });
		this.CONSUME(RightParenthesis);
	});

	public floorFunction = this.RULE("floorFunction", () => {
		this.CONSUME(FloorFunction);
		this.CONSUME(LeftParenthesis);
		this.SUBRULE(this.expression, { LABEL: "x" });
		this.OPTION(() => {
			this.CONSUME(CommaSign);
			this.SUBRULE2(this.expression, { LABEL: "n" });
		});
		this.CONSUME(RightParenthesis);
	});

	public gcdFunction = this.RULE("gcdFunction", () => {
		this.CONSUME(GcdFunction);
		this.CONSUME(LeftParenthesis);
		this.SUBRULE(this.expression);
		this.AT_LEAST_ONE(() => {
			this.CONSUME(CommaSign);
			this.SUBRULE2(this.expression);
		});
		this.CONSUME(RightParenthesis);
	});

	public hypotFunction = this.RULE("hypotFunction", () => {
		this.CONSUME(HypotFunction);
		this.CONSUME(LeftParenthesis);
		this.SUBRULE(this.expression);
		this.MANY(() => {
			this.CONSUME(CommaSign);
			this.SUBRULE2(this.expression);
		});
		this.CONSUME(RightParenthesis);
	});

	public lcmFunction = this.RULE("lcmFunction", () => {
		this.CONSUME(LcmFunction);
		this.CONSUME(LeftParenthesis);
		this.SUBRULE(this.expression);
		this.AT_LEAST_ONE(() => {
			this.CONSUME(CommaSign);
			this.SUBRULE2(this.expression);
		});
		this.CONSUME(RightParenthesis);
	});

	public logFunction = this.RULE("logFunction", () => {
		this.CONSUME(LogFunction);
		this.CONSUME(LeftParenthesis);
		this.SUBRULE(this.expression, { LABEL: "x" });
		this.OPTION(() => {
			this.CONSUME(CommaSign);
			this.SUBRULE2(this.expression, { LABEL: "base" });
		});
		this.CONSUME(RightParenthesis);
	});

	public log10Function = this.RULE("log10Function", () => {
		this.CONSUME(Log10Function);
		this.CONSUME(LeftParenthesis);
		this.SUBRULE(this.expression, { LABEL: "x" });
		this.CONSUME(RightParenthesis);
	});

	public log2Function = this.RULE("log2Function", () => {
		this.CONSUME(Log2Function);
		this.CONSUME(LeftParenthesis);
		this.SUBRULE(this.expression, { LABEL: "x" });
		this.CONSUME(RightParenthesis);
	});

	public nthRootFunction = this.RULE("nthRootFunction", () => {
		this.CONSUME(NthRootFunction);
		this.CONSUME(LeftParenthesis);
		this.SUBRULE(this.expression, { LABEL: "a" });
		this.OPTION(() => {
			this.CONSUME(CommaSign);
			this.SUBRULE2(this.expression, { LABEL: "root" });
		});
		this.CONSUME(RightParenthesis);
	});

	public powFunction = this.RULE("powFunction", () => {
		this.CONSUME(PowFunction);
		this.CONSUME(LeftParenthesis);
		this.SUBRULE(this.expression, { LABEL: "x" });
		this.CONSUME(CommaSign);
		this.SUBRULE2(this.expression, { LABEL: "y" });
		this.CONSUME(RightParenthesis);
	});

	public roundFunction = this.RULE("roundFunction", () => {
		this.CONSUME(RoundFunction);
		this.CONSUME(LeftParenthesis);
		this.SUBRULE(this.expression, { LABEL: "x" });
		this.OPTION(() => {
			this.CONSUME(CommaSign);
			this.SUBRULE2(this.expression, { LABEL: "n" });
		});
		this.CONSUME(RightParenthesis);
	});

	public sqrtFunction = this.RULE("sqrtFunction", () => {
		this.CONSUME(SqrtFunction);
		this.CONSUME(LeftParenthesis);
		this.SUBRULE(this.expression, { LABEL: "x" });
		this.CONSUME(RightParenthesis);
	});

	public squareFunction = this.RULE("squareFunction", () => {
		this.CONSUME(SquareFunction);
		this.CONSUME(LeftParenthesis);
		this.SUBRULE(this.expression, { LABEL: "x" });
		this.CONSUME(RightParenthesis);
	});
}

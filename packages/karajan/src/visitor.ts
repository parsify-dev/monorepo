import { tokenMatcher } from "chevrotain";
import {
	type BigNumber,
	type MathType,
	abs,
	add,
	bignumber,
	cbrt,
	ceil,
	cube,
	divide,
	exp,
	floor,
	log,
	log2,
	log10,
	mod,
	multiply,
	nthRoot,
	pow,
	round,
	sqrt,
	square,
	subtract,
} from "mathjs";
import {
	AbsFunctionCstChildren,
	AdditionExpressionCstChildren,
	AtomicExpressionCstChildren,
	CbrtFunctionCstChildren,
	CeilFunctionCstChildren,
	CubeFunctionCstChildren,
	ExpFunctionCstChildren,
	ExponentiationExpressionCstChildren,
	ExpressionCstChildren,
	FloorFunctionCstChildren,
	GcdFunctionCstChildren,
	HypotFunctionCstChildren,
	LcmFunctionCstChildren,
	Log2FunctionCstChildren,
	Log10FunctionCstChildren,
	LogFunctionCstChildren,
	MultiplicationExpressionCstChildren,
	NthRootFunctionCstChildren,
	ParenthesisExpressionCstChildren,
	PowFunctionCstChildren,
	RoundFunctionCstChildren,
	SqrtFunctionCstChildren,
	SquareFunctionCstChildren,
} from "../definitions.js";
import { KarajanParser } from "./parser.js";
import {
	AdditionSign,
	DivisionSign,
	MultiplicationSign,
	tokens,
} from "./tokens.js";
import { UnitGroup, siUnitPerGroup, units } from "./units.js";
import { isDefined, isNullish } from "./utils.js";

export const parser = new KarajanParser(tokens);
const BaseExpressionVisitor = parser.getBaseCstVisitorConstructor();

export class ExpressionVisitor extends BaseExpressionVisitor {
	identifiers = new Map<string, { value: BigNumber; isConstant: boolean }>();
	usePercentMode = false;
	unitGroup: UnitGroup | undefined;

	constructor() {
		super();
		this.validateVisitor();
	}

	expression(context: ExpressionCstChildren) {
		return context.additionExpression?.map((node) => this.visit(node));
	}

	additionExpression(context: AdditionExpressionCstChildren) {
		const lhs = this.visit(context.lhs);

		if (isNullish(lhs)) {
			return;
		}

		let result = bignumber(lhs);

		if (isDefined(context.rhs)) {
			context.rhs.forEach((rhsOperand, idx) => {
				const rhsValue = bignumber(this.visit(rhsOperand));
				const operator = context.AdditionOperator?.[idx];

				if (isNullish(operator)) {
					return;
				}

				if (tokenMatcher(operator, AdditionSign)) {
					result = add(
						result,
						this.usePercentMode
							? divide(multiply(result, rhsValue), 100)
							: rhsValue,
					);
				} else {
					// Minus
					result = subtract(
						result,
						this.usePercentMode
							? divide(multiply(result, rhsValue), 100)
							: rhsValue,
					);
				}
			});
		}

		if (isDefined(context.Identifier?.[0]) && isDefined(context.EqualSign)) {
			this.identifiers.set(context.Identifier[0].image, {
				value: result,
				isConstant: !!context.Constant,
			});
		}

		if (isDefined(this.unitGroup)) {
			const siUnit = siUnitPerGroup.get(this.unitGroup) ?? "";

			this.unitGroup = undefined;

			return `${result} ${siUnit}`.trim();
		}

		return result;
	}

	multiplicationExpression(context: MultiplicationExpressionCstChildren) {
		const lhs = this.visit(context.lhs);

		if (isNullish(lhs)) {
			return;
		}

		let result = bignumber(lhs);

		if (isDefined(context.rhs)) {
			context.rhs.forEach((rhsOperand, idx) => {
				const rhsValue = bignumber(this.visit(rhsOperand));
				const operator = context.MultiplicationOperator?.[idx];

				if (isNullish(operator)) {
					return;
				}

				if (tokenMatcher(operator, MultiplicationSign)) {
					result = multiply(
						result,
						this.usePercentMode
							? divide(multiply(result, rhsValue), 100)
							: rhsValue,
					);
				} else if (tokenMatcher(operator, DivisionSign)) {
					result = divide(
						result,
						this.usePercentMode
							? divide(multiply(result, rhsValue), 100)
							: rhsValue,
					);
				} else {
					result = mod(result, rhsValue);
				}
			});
		}

		return result;
	}

	exponentiationExpression(context: ExponentiationExpressionCstChildren) {
		const lhs = this.visit(context.lhs);

		if (isNullish(lhs)) {
			return;
		}

		let result = bignumber(Array.isArray(lhs) ? lhs[0] : lhs);

		if (isDefined(context.rhs)) {
			for (const rhsOperand of context.rhs) {
				const rhsValue = bignumber(this.visit(rhsOperand));

				result = pow(result, rhsValue);
			}
		}

		return result;
	}

	atomicExpression(context: AtomicExpressionCstChildren) {
		if (isDefined(context.parenthesisExpression)) {
			return this.visit(context.parenthesisExpression);
		}

		// if (isDefined(context.exponentiationExpression)) {
		// 	return this.visit(context.exponentiationExpression);
		// }

		const numericalAmount = context.NumberLiteral?.[0]?.image;

		if (isDefined(numericalAmount)) {
			if (isDefined(context.PercentSign)) {
				this.usePercentMode = true;
			} else {
				this.usePercentMode = false;
			}

			const unitName = context.Unit?.[0]?.image;

			if (isDefined(unitName)) {
				const unit = units.get(unitName);

				if (isDefined(unit)) {
					if (isDefined(this.unitGroup) && unit.group !== this.unitGroup) {
						return;
					}

					this.unitGroup = unit.group;

					return multiply(numericalAmount as unknown as MathType, unit.value);
				}
			}

			return numericalAmount;
		}

		const identifierName = context.Identifier?.[0]?.image;

		if (isDefined(identifierName)) {
			const identifier = this.identifiers.get(identifierName);

			if (isDefined(identifier)) {
				return identifier.value;
			}
		}

		if (isDefined(context.absFunction)) {
			return this.visit(context.absFunction);
		}

		if (isDefined(context.cbrtFunction)) {
			return this.visit(context.cbrtFunction);
		}

		if (isDefined(context.ceilFunction)) {
			return this.visit(context.ceilFunction);
		}

		if (isDefined(context.cubeFunction)) {
			return this.visit(context.cubeFunction);
		}

		if (isDefined(context.expFunction)) {
			return this.visit(context.expFunction);
		}

		if (isDefined(context.floorFunction)) {
			return this.visit(context.floorFunction);
		}

		if (isDefined(context.gcdFunction)) {
			return this.visit(context.gcdFunction);
		}

		if (isDefined(context.hypotFunction)) {
			return this.visit(context.hypotFunction);
		}

		if (isDefined(context.lcmFunction)) {
			return this.visit(context.lcmFunction);
		}

		if (isDefined(context.logFunction)) {
			return this.visit(context.logFunction);
		}

		if (isDefined(context.log10Function)) {
			return this.visit(context.log10Function);
		}

		if (isDefined(context.log2Function)) {
			return this.visit(context.log2Function);
		}

		if (isDefined(context.nthRootFunction)) {
			return this.visit(context.nthRootFunction);
		}

		if (isDefined(context.powFunction)) {
			return this.visit(context.powFunction);
		}

		if (isDefined(context.roundFunction)) {
			return this.visit(context.roundFunction);
		}

		if (isDefined(context.sqrtFunction)) {
			return this.visit(context.sqrtFunction);
		}

		if (isDefined(context.squareFunction)) {
			return this.visit(context.squareFunction);
		}
	}

	parenthesisExpression(context: ParenthesisExpressionCstChildren) {
		return this.visit(context.expression);
	}

	absFunction(context: AbsFunctionCstChildren) {
		const x = bignumber(this.visit(context.x)[0]);

		return abs(x);
	}

	cbrtFunction(context: CbrtFunctionCstChildren) {
		const x = bignumber(this.visit(context.x)[0]);

		return cbrt(x);
	}

	ceilFunction(context: CeilFunctionCstChildren) {
		const x = bignumber(this.visit(context.x)[0]);

		if (isNullish(context.n)) {
			return ceil(x);
		}

		const n = this.visit(context.n)[0];

		return ceil(x, bignumber(n));
	}

	cubeFunction(context: CubeFunctionCstChildren) {
		const x = bignumber(this.visit(context.x)[0]);

		return cube(x);
	}

	expFunction(context: ExpFunctionCstChildren) {
		const x = bignumber(this.visit(context.x)[0]);

		return exp(x);
	}

	floorFunction(context: FloorFunctionCstChildren) {
		const x = bignumber(this.visit(context.x)[0]);

		if (isNullish(context.n)) {
			return floor(x);
		}

		const n = this.visit(context.n)[0];

		return floor(x, bignumber(n));
	}

	gcdFunction(context: GcdFunctionCstChildren) {
		console.log(context);
	}

	hypotFunction(context: HypotFunctionCstChildren) {
		console.log(context);
	}

	lcmFunction(context: LcmFunctionCstChildren) {
		console.log(context);
	}

	logFunction(context: LogFunctionCstChildren) {
		const x = bignumber(this.visit(context.x)[0]);

		if (isNullish(context.base)) {
			return log(x);
		}

		const base = this.visit(context.base)[0];

		return log(x, bignumber(base));
	}

	log10Function(context: Log10FunctionCstChildren) {
		const x = bignumber(this.visit(context.x)[0]);

		return log10(x);
	}

	log2Function(context: Log2FunctionCstChildren) {
		const x = bignumber(this.visit(context.x)[0]);

		return log2(x);
	}

	nthRootFunction(context: NthRootFunctionCstChildren) {
		const a = bignumber(this.visit(context.a)[0]);

		if (isNullish(context.root)) {
			return nthRoot(a);
		}

		const root = this.visit(context.root)[0];

		return nthRoot(a, bignumber(root));
	}

	powFunction(context: PowFunctionCstChildren) {
		const x = bignumber(this.visit(context.x)[0]);
		const y = bignumber(this.visit(context.y)[0]);

		return pow(x, y);
	}

	roundFunction(context: RoundFunctionCstChildren) {
		const x = bignumber(this.visit(context.x)[0]);

		if (isNullish(context.n)) {
			return round(x);
		}

		const n = this.visit(context.n)[0];

		return round(x, bignumber(n));
	}

	sqrtFunction(context: SqrtFunctionCstChildren) {
		const x = bignumber(this.visit(context.x)[0]);

		return sqrt(x);
	}

	squareFunction(context: SquareFunctionCstChildren) {
		const x = bignumber(this.visit(context.x)[0]);

		return square(x);
	}
}

import { Lexer, createToken } from "chevrotain";

export const AdditionOperator = createToken({
	name: "AdditionOperator",
	pattern: Lexer.NA,
});
export const AdditionSign = createToken({
	name: "AdditionSign",
	pattern: /\+/,
	categories: AdditionOperator,
});
export const SubtractionSign = createToken({
	name: "SubtractionSign",
	pattern: /-/,
	categories: AdditionOperator,
});

export const MultiplicationOperator = createToken({
	name: "MultiplicationOperator",
	pattern: Lexer.NA,
});
export const MultiplicationSign = createToken({
	name: "MultiplicationSign",
	pattern: /\*/,
	categories: MultiplicationOperator,
});
export const DivisionSign = createToken({
	name: "DivisionSign",
	pattern: /\//,
	categories: MultiplicationOperator,
});

export const ModuloSign = createToken({
	name: "ModuloSign",
	pattern: / \% /,
	categories: MultiplicationOperator,
});
export const PercentSign = createToken({ name: "PercentSign", pattern: /\%/ });

export const LeftParenthesis = createToken({
	name: "LeftParenthesis",
	pattern: /\(/,
});
export const RightParenthesis = createToken({
	name: "RightParenthesis",
	pattern: /\)/,
});
export const NumberLiteral = createToken({
	name: "NumberLiteral",
	pattern: /-?(0|[1-9]\d*)(\.\d+)?([eE][+-]?\d+)?/,
});

export const ExponentiationSign = createToken({
	name: "ExponentiationSign",
	pattern: /\^/,
});

export const Identifier = createToken({
	name: "Identifier",
	pattern: /[a-zA-Z]\w*/,
});

// Arithmetic functions
export const AbsFunction = createToken({
	name: "AbsFunction",
	pattern: /abs/,
	longer_alt: Identifier,
});
export const CbrtFunction = createToken({
	name: "CbrtFunction",
	pattern: /cbrt/,
	longer_alt: Identifier,
});
export const CeilFunction = createToken({
	name: "CeilFunction",
	pattern: /ceil/,
	longer_alt: Identifier,
});
export const CubeFunction = createToken({
	name: "CubeFunction",
	pattern: /cube/,
	longer_alt: Identifier,
});
export const ExpFunction = createToken({
	name: "ExpFunction",
	pattern: /exp/,
	longer_alt: Identifier,
});
export const FloorFunction = createToken({
	name: "FloorFunction",
	pattern: /floor/,
	longer_alt: Identifier,
});
export const GcdFunction = createToken({
	name: "GcdFunction",
	pattern: /gcd/,
	longer_alt: Identifier,
});
export const HypotFunction = createToken({
	name: "HypotFunction",
	pattern: /hypot/,
	longer_alt: Identifier,
});
export const LcmFunction = createToken({
	name: "LcmFunction",
	pattern: /lcm/,
	longer_alt: Identifier,
});
export const LogFunction = createToken({
	name: "LogFunction",
	pattern: /log/,
	longer_alt: Identifier,
});
export const Log10Function = createToken({
	name: "Log10Function",
	pattern: /log10/,
	longer_alt: Identifier,
});
export const Log2Function = createToken({
	name: "Log2Function",
	pattern: /log2/,
	longer_alt: Identifier,
});
export const NthRootFunction = createToken({
	name: "NthRootFunction",
	pattern: /nthRoot/,
	longer_alt: Identifier,
});
export const PowFunction = createToken({
	name: "PowFunction",
	pattern: /pow/,
	longer_alt: Identifier,
});
export const RoundFunction = createToken({
	name: "RoundFunction",
	pattern: /round/,
	longer_alt: Identifier,
});
export const SqrtFunction = createToken({
	name: "SqrtFunction",
	pattern: /sqrt/,
	longer_alt: Identifier,
});
export const SquareFunction = createToken({
	name: "SquareFunction",
	pattern: /square/,
	longer_alt: Identifier,
});

export const CommaSign = createToken({ name: "CommaSign", pattern: /,/ });

export const EqualSign = createToken({ name: "EqualSign", pattern: /\=/ });

export const Constant = createToken({
	name: "Constant",
	pattern: /const(ant)?/,
	longer_alt: Identifier,
});

export const WhiteSpace = createToken({
	name: "WhiteSpace",
	pattern: /\s+/,
	group: Lexer.SKIPPED,
});
export const NewLine = createToken({ name: "NewLine", pattern: /\r?\n/ });

export const Unit = createToken({
	name: "Unit",
	pattern: Lexer.NA,
});
export const MeterShort = createToken({
	name: "MeterShort",
	pattern: /m/,
	categories: Unit,
	longer_alt: Identifier,
});
export const MeterLong = createToken({
	name: "MeterLong",
	pattern: /meters?/,
	categories: Unit,
	longer_alt: Identifier,
});
export const MileShort = createToken({
	name: "MileShort",
	pattern: /mi/,
	categories: Unit,
	longer_alt: Identifier,
});
export const MileLong = createToken({
	name: "MileLong",
	pattern: /miles?/,
	categories: Unit,
	longer_alt: Identifier,
});

export const tokens = [
	// Because it's whitespace-sensitive
	ModuloSign,

	WhiteSpace,

	NumberLiteral,
	AdditionSign,
	SubtractionSign,
	MultiplicationSign,
	DivisionSign,

	LeftParenthesis,
	RightParenthesis,
	ExponentiationSign,
	AdditionOperator,
	MultiplicationOperator,

	AbsFunction,
	CbrtFunction,
	CeilFunction,
	CubeFunction,
	ExpFunction,
	FloorFunction,
	GcdFunction,
	HypotFunction,
	LcmFunction,
	Log10Function,
	Log2Function,
	LogFunction,
	NthRootFunction,
	PowFunction,
	RoundFunction,
	SqrtFunction,
	SquareFunction,

	CommaSign,

	EqualSign,
	Constant,

	MileLong,
	MileShort,
	MeterLong,
	MeterShort,
	Unit,

	Identifier,
	PercentSign,
];

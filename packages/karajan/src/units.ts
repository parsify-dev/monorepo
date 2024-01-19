import { bignumber } from "mathjs";

export enum UnitGroup {
	LENGTH = "LENGTH",
}

const units = new Map([
	["m", { value: bignumber(1), group: UnitGroup.LENGTH }],
	["meter", { value: bignumber(1), group: UnitGroup.LENGTH }],
	["meters", { value: bignumber(1), group: UnitGroup.LENGTH }],

	["mi", { value: bignumber(1609.34), group: UnitGroup.LENGTH }],
	["mile", { value: bignumber(1609.34), group: UnitGroup.LENGTH }],
	["miles", { value: bignumber(1609.34), group: UnitGroup.LENGTH }],
]);

const siUnitPerGroup = new Map([[UnitGroup.LENGTH, "m"]]);

export { units, siUnitPerGroup };

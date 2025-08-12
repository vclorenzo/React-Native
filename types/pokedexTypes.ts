export type TCharmander = {
	name: string;
	type: string;
	image: any;
	hp: number;
	moves: MovesType[];
	weakness?: WeaknessType;
	resistance?: ResistanceType;
	retreatCost: string;
	pokeDexEntry?: string;
	cardDetails: {
		rarity: string;
		set: string;
		illustrator: string;
	};
};

type MovesType = {
	name: string;
	type: string;
	description?: string;
	power: number;
};

type WeaknessType = { name: string; multiplier: number };

type ResistanceType = { name: string; power: number };

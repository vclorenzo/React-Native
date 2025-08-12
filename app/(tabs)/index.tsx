import { Platform, SafeAreaView, StyleSheet } from 'react-native';

import PokemonCard from '@/components/custom/PokemonCard';
import { TCharmander } from '@/types/pokedexTypes';

export default function HomeScreen() {
	const charmanderData: TCharmander = {
		name: 'Charmander',
		type: '🔥',
		image: require('../../assets/images/pokedex/charmander.png'),
		hp: 70,
		moves: [
			{
				name: 'Fire Fang',
				type: '🔥✴️',
				power: 20,
				description: "Your opponent's Pokémon is now burned.",
			},
			{
				name: 'Flamethrower',
				type: '🔥🔥✴️',
				power: 80,
				description: 'Discard a Fire Energy card from this Pokémon.',
			},
		],
		weakness: { name: '💧', multiplier: 2 },
		retreatCost: '✴️✴️',
		cardDetails: {
			illustrator: 'kirisAki',
			set: '🅰️',
			rarity: 'SV6 Common',
		},
		pokeDexEntry:
			'From the time is was born, a flame burns at the tip of its tail. It is said that Charmander dies if its flame goes out.',
	};
	return (
		<SafeAreaView style={styles.container}>
			<PokemonCard {...charmanderData} />
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: '#fff',
		paddingTop: Platform.OS === 'android' ? 25 : 0, // Adjust for Android status bar height
	},
});

import { TCharmander } from '@/types/pokedexTypes';
import React from 'react';
import { Image, Platform, StyleSheet, Text, View } from 'react-native';
import MyAppText from '../ui/MyAppText';

const PokemonCard = ({
	name,
	type,
	image,
	hp,
	moves,
	weakness,
	resistance,
	retreatCost,
	cardDetails,

	pokeDexEntry,
}: TCharmander) => {
	return (
		<View style={styles.card}>
			<View style={styles.nameContainer}>
				<Text style={styles.name}>{name}</Text>
				<MyAppText style={styles.hp}>
					HP {hp} {type}
				</MyAppText>
			</View>
			<Image
				source={image}
				style={styles.image}
				accessibilityLabel={`${name} pokemon`}
				resizeMode="contain"
			/>
			<View style={{ marginBottom: 10 }}>
				{/* <View style={{ marginBottom: 50 }}> */}
				{moves.map((move) => (
					<View key={move.name} style={styles.movesContainer}>
						<View style={styles.movesStatsContainer}>
							<MyAppText>{move.type}</MyAppText>
							<MyAppText>{move.name}</MyAppText>
							<MyAppText>{move.power}</MyAppText>
						</View>
						<View>
							<MyAppText>{move.description}</MyAppText>
						</View>
					</View>
				))}
			</View>

			<View style={styles.statsContainer}>
				<View style={[styles.statsDetailsContainer, { flex: 2 }]}>
					<MyAppText>
						weakness: {weakness?.name} x{weakness?.multiplier} | resistance:
						{resistance ? `${resistance?.name} -${resistance?.power}` : ''}
					</MyAppText>
				</View>
				<View style={[styles.statsDetailsContainer, { flex: 1 }]}>
					<MyAppText>retreat: {retreatCost}</MyAppText>
				</View>
			</View>
			<View style={styles.cardContainer}>
				<View style={{ flex: 1.5 }}>
					<MyAppText>Illus. {cardDetails.illustrator}</MyAppText>
					<MyAppText>
						{cardDetails.set} {cardDetails.rarity}
					</MyAppText>
					<MyAppText>© Pokemon</MyAppText>
				</View>
				<View style={{ flex: 3 }}>
					<MyAppText>{pokeDexEntry}</MyAppText>
				</View>
			</View>
		</View>
	);
};

export default PokemonCard;

const styles = StyleSheet.create({
	card: {
		backgroundColor: '#ef512e',
		borderRadius: 16,
		borderWidth: 12,
		borderColor: '#ffe365',
		padding: 16,
		margin: 16,
		overflow: 'visible', // allow children to overflow
		...Platform.select({
			ios: {
				shadowOffset: { width: 2, height: 2 },
				shadowColor: '#333',
				shadowOpacity: 0.3,
				shadowRadius: 4,
			},
			android: {
				elevation: 5,
			},
		}),
	},
	nameContainer: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		marginBottom: 32,
	},
	name: {
		fontSize: 24,
		fontWeight: 'bold',
		fontFamily: 'Gill Sans',
	},
	hp: {
		fontSize: 22,
	},
	image: {
		width: '100%',
		height: 250,
		marginBottom: 16,
	},
	movesContainer: {
		marginBottom: 10,
		rowGap: 8,
	},
	movesStatsContainer: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
	},
	statsContainer: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		columnGap: 16,
		marginBottom: 16,
		marginHorizontal: -20,
	},
	statsDetailsContainer: {
		backgroundColor: '#e6e4e7',
		alignSelf: 'center',
		padding: 3,
		paddingLeft: 8,
		borderRadius: 8,
	},
	cardContainer: {
		flexDirection: 'row',
	},
});

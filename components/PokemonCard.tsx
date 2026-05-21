import { View, Text, Image, StyleSheet } from 'react-native';
import { Pokemon } from '../types/pokemon';

type Props = {
  pokemon: Pokemon;
};

export function PokemonCard({ pokemon }: Props) {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: pokemon.image }}
        style={{ width: 120, height: 120 }}
      />
      <Text style={styles.name}>{pokemon.name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 20,
    alignItems: 'center',
  },
  name: {
    fontSize: 18,
    marginTop: 10,
    textTransform: 'capitalize',
  },
});
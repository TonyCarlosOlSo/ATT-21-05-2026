import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import { Pokemon } from '../types/pokemon';
import { getPokemonByName } from '../services/api';
import { PokemonCard } from '../components/PokemonCard';

export function HomeScreen() {
  const [search, setSearch] = useState('');
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSearch() {
    if (!search) return;

    try {
      setLoading(true);
      setError('');
      setPokemon(null);

      const result = await getPokemonByName(search);
      setPokemon(result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Buscar Pokémon</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o nome"
        value={search}
        onChangeText={setSearch}
      />

      <Button title="Buscar" onPress={handleSearch} />

      {loading && <ActivityIndicator size="large" />}

      {error ? <Text style={styles.error}>{error}</Text> : null}

      {pokemon && <PokemonCard pokemon={pokemon} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 50,
  },
  title: {
    fontSize: 22,
    marginBottom: 10,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
  },
  error: {
    color: 'red',
    marginTop: 10,
    textAlign: 'center',
  },
});
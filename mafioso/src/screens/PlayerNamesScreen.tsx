import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList } from 'react-native';
import colors from '../theme/colors';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import PrimaryButton from '../components/PrimaryButton';

type Props = NativeStackScreenProps<RootStackParamList, 'PlayerNames'>;

export default function PlayerNamesScreen({ route, navigation }: Props) {
  const { playerCount } = route.params;
  const [names, setNames] = useState<string[]>(
    Array.from({ length: playerCount }, (_, i) => `Player ${i + 1}`)
  );

  const isValid = useMemo(() => {
    const trimmed = names.map(n => n.trim());
    const allFilled = trimmed.every(n => n.length >= 1);
    const unique = new Set(trimmed.map(n => n.toLowerCase())).size === trimmed.length;
    return allFilled && unique;
  }, [names]);

  const setName = (index: number, value: string) => {
    setNames(prev => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}> 
      <Text style={styles.title}>Enter player names</Text>
      <Text style={styles.subtitle}>Make sure names are unique.</Text>

      <FlatList
        data={names}
        keyExtractor={(_, idx) => String(idx)}
        contentContainerStyle={{ paddingVertical: 14 }}
        renderItem={({ item, index }) => (
          <TextInput
            value={item}
            onChangeText={(v) => setName(index, v)}
            style={styles.input}
            autoCapitalize="words"
            autoCorrect={false}
          />
        )}
      />

      {!isValid && (
        <Text style={styles.warn}>
          Names must be non-empty and unique.
        </Text>
      )}

      <PrimaryButton
        title="Assign Roles"
        disabled={!isValid}
        onPress={() => navigation.navigate('AssignedRoles', { playerNames: names.map(n => n.trim()) })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 22 },
  title: { fontSize: 26, fontWeight: '900', textAlign: 'center', marginTop: 8, color: colors.white },
  subtitle: { textAlign: 'center', opacity: 0.85, marginTop: 6, color: colors.muted },
  input: {
    borderWidth: 0,
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    backgroundColor: colors.panel,
    fontSize: 16,
    color: colors.white,
    // elevated look
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 3,
  },
  warn: { textAlign: 'center', color: colors.warning, fontWeight: '700', marginBottom: 10, marginTop: 6 },
});

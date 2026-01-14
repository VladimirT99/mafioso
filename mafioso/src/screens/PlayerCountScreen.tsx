import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, TextInput } from 'react-native';
import colors from '../theme/colors';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import PrimaryButton from '../components/PrimaryButton';

type Props = NativeStackScreenProps<RootStackParamList, 'PlayerCount'>;

export default function PlayerCountScreen({ navigation }: Props) {
  const [value, setValue] = useState('6');

  const parsed = useMemo(() => {
    const n = parseInt(value.trim(), 10);
    if (Number.isNaN(n)) return null;
    return n;
  }, [value]);

  const isValid = parsed !== null && parsed >= 4 && parsed <= 20;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}> 
      <Text style={styles.label}>Enter number of players</Text>

  <TextInput
        keyboardType="number-pad"
        value={value}
        onChangeText={setValue}
        style={styles.input}
        placeholder="e.g. 8"
        maxLength={2}
      />

      <Text style={styles.hint}>Recommended: 4–20 players</Text>
      {!isValid && <Text style={styles.warn}>Please enter a number between 4 and 20.</Text>}

      <View style={styles.buttonContainer}>
        <PrimaryButton
          title="Next"
          disabled={!isValid}
          onPress={() => navigation.navigate('PlayerNames', { playerCount: parsed ?? 0 })}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24, paddingTop: 20, paddingBottom: 32, justifyContent: 'center' },
  label: { fontSize: 28, fontWeight: '900', marginBottom: 24, textAlign: 'center', color: colors.white },
  input: {
    borderWidth: 0,
    borderRadius: 16,
    padding: 18,
    fontSize: 22,
    textAlign: 'center',
    backgroundColor: colors.panel,
    color: colors.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.14,
    shadowRadius: 18,
    elevation: 4,
    marginBottom: 12,
  },
  hint: { textAlign: 'center', marginTop: 8, opacity: 0.8, color: colors.muted, fontSize: 15 },
  warn: { textAlign: 'center', marginTop: 12, color: colors.warning, fontWeight: '800', fontSize: 14 },
  buttonContainer: {
    marginTop: 24,
  },
});

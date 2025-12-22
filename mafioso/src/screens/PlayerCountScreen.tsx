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

      <View style={{ height: 18 }} />

      <PrimaryButton
        title="Next"
        disabled={!isValid}
        onPress={() => navigation.navigate('PlayerNames', { playerCount: parsed ?? 0 })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  label: { fontSize: 22, fontWeight: '800', marginBottom: 10, textAlign: 'center', color: colors.white },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 14,
    fontSize: 18,
    textAlign: 'center',
    backgroundColor: colors.inputBg,
    color: colors.white,
  },
  hint: { textAlign: 'center', marginTop: 10, opacity: 0.8, color: colors.muted },
  warn: { textAlign: 'center', marginTop: 8, color: colors.warning, fontWeight: '700' },
});

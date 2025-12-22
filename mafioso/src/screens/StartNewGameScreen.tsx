import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../theme/colors';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import PrimaryButton from '../components/PrimaryButton';

type Props = NativeStackScreenProps<RootStackParamList, 'StartNewGame'>;

export default function StartNewGameScreen({ navigation }: Props) {
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}> 
      <Text style={styles.title}>Mafioso</Text>
      <Text style={styles.subtitle}>Narrator mode (one phone)</Text>

      <View style={{ height: 18 }} />

      <PrimaryButton title="Start New Game" onPress={() => navigation.navigate('PlayerCount')} />

      <View style={{ height: 24 }} />

      <Text style={styles.note}>
        V1 assigns roles on this device and reveals them one-by-one. No accounts, no internet.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 28, justifyContent: 'center' },
  title: { fontSize: 48, fontWeight: '900', textAlign: 'center', color: colors.white, letterSpacing: 0.6 },
  subtitle: { fontSize: 16, opacity: 0.85, textAlign: 'center', marginTop: 6, color: colors.muted },
  note: { textAlign: 'center', opacity: 0.8, lineHeight: 20, color: colors.muted, marginTop: 8 },
});

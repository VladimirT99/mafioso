import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import colors from '../theme/colors';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import PrimaryButton from '../components/PrimaryButton';
import { assignRoles } from '../utils/roles';
import type { PlayerRole } from '../types/game';

type Props = NativeStackScreenProps<RootStackParamList, 'AssignedRoles'>;

export default function AssignedRolesScreen({ route, navigation }: Props) {
  const { playerNames } = route.params;

  const assignments: PlayerRole[] = useMemo(() => assignRoles(playerNames), [playerNames]);

  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const current = assignments[index];
  const isLast = index >= assignments.length - 1;

  const nextPlayer = () => {
    setRevealed(false);
    setIndex((i) => Math.min(i + 1, assignments.length - 1));
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}> 
      <Text style={styles.top}>Pass the phone to:</Text>
      <View style={styles.nameRow}>
        <View style={styles.accent} />
        <Text style={styles.name}>{current.name}</Text>
      </View>

      <View style={{ height: 18 }} />

  <Pressable onPress={() => setRevealed((r) => !r)} style={styles.card}>
        <Text style={styles.cardTitle}>
          {revealed ? 'Your role is:' : 'Tap to reveal your role'}
        </Text>
        <Text style={styles.role}>
          {revealed ? current.role : '•••••'}
        </Text>
        <Text style={styles.cardHint}>
          {revealed ? 'Tap again to hide' : 'Keep it secret'}
        </Text>
  </Pressable>

      <View style={{ height: 18 }} />

      {!isLast ? (
        <PrimaryButton
          title="Next Player"
          onPress={nextPlayer}
          disabled={!revealed} // forces reveal before moving on
        />
      ) : (
        <>
          <PrimaryButton
            title="Finish"
            onPress={() => navigation.popToTop()}
            disabled={!revealed}
          />
          <View style={{ height: 10 }} />
          <Text style={styles.smallNote}>
            V1 ends here. Next versions will add night/day flow and voting.
          </Text>
        </>
      )}

      <View style={{ height: 14 }} />
      <Text style={styles.progress}>
        Player {index + 1} / {assignments.length}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  top: { textAlign: 'center', fontSize: 16, opacity: 0.9, color: colors.muted },
  nameRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  accent: { width: 8, height: 8, borderRadius: 8, backgroundColor: colors.blood, marginRight: 10 },
  name: { textAlign: 'center', fontSize: 36, fontWeight: '900', marginTop: 6, color: colors.white },
  card: {
    borderWidth: 0,
    backgroundColor: colors.panel,
    borderRadius: 20,
    padding: 22,
    alignItems: 'center',
    shadowColor: colors.blood,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 22,
    elevation: 6,
  },
  cardTitle: { fontSize: 16, fontWeight: '800', opacity: 0.9, color: colors.muted },
  role: { fontSize: 44, fontWeight: '900', marginTop: 12, color: colors.white, letterSpacing: 0.6 },
  cardHint: { marginTop: 12, opacity: 0.8, color: colors.muted },
  progress: { textAlign: 'center', opacity: 0.75, color: colors.muted },
  smallNote: { textAlign: 'center', opacity: 0.75, color: colors.muted },
});

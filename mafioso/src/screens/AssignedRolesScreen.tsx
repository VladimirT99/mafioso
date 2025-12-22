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
      <Text style={styles.name}>{current.name}</Text>

      <View style={{ height: 18 }} />

      <Pressable
        onPress={() => setRevealed((r) => !r)}
        style={styles.card}
      >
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
  top: { textAlign: 'center', fontSize: 16, opacity: 0.85, color: colors.muted },
  name: { textAlign: 'center', fontSize: 34, fontWeight: '900', marginTop: 6, color: colors.white },
  card: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.panel,
    borderRadius: 18,
    padding: 18,
    alignItems: 'center',
  },
  cardTitle: { fontSize: 16, fontWeight: '800', opacity: 0.9, color: colors.muted },
  role: { fontSize: 40, fontWeight: '900', marginTop: 10, color: colors.white },
  cardHint: { marginTop: 10, opacity: 0.75, color: colors.muted },
  progress: { textAlign: 'center', opacity: 0.75, color: colors.muted },
  smallNote: { textAlign: 'center', opacity: 0.75, color: colors.muted },
});

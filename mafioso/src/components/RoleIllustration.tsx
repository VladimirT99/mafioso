import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { Role } from '../types/game';

type Props = {
  role: Role;
  size?: number;
};

const roleIcons: Record<Role, string> = {
  Killer: '🔪',
  Villager: '👤',
  Cop: '👮',
  Healer: '💊',
  Silencer: '🔇',
};

export default function RoleIllustration({ role, size = 120 }: Props) {
  return (
    <View style={styles.container}>
      <Text style={[styles.icon, { fontSize: size }]}>{roleIcons[role]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    textAlign: 'center',
  },
});

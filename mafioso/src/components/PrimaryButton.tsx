import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import colors from '../theme/colors';

export default function PrimaryButton(props: {
  title: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      onPress={props.onPress}
      disabled={props.disabled}
      style={({ pressed }) => [
  styles.btn,
  props.disabled ? styles.disabled : null,
  pressed && !props.disabled ? styles.pressed : null,
      ]}
    >
      <Text style={styles.text}>{props.title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 12,
    backgroundColor: colors.blood,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 6,
  },
  pressed: { transform: [{ translateY: 1 }], backgroundColor: colors.bloodDark },
  disabled: { opacity: 0.45, backgroundColor: colors.panel },
  text: { color: colors.white, fontSize: 16, fontWeight: '700' },
});

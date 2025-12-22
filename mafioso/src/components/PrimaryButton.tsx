import React from 'react';
import { Pressable, Text, StyleSheet, View } from 'react-native';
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
        styles.wrapper,
        props.disabled ? styles.disabledWrapper : null,
        pressed && !props.disabled ? styles.pressedWrapper : null,
      ]}
      accessibilityRole="button"
    >
      <View style={styles.inner}>
        <Text style={styles.text}>{props.title.toUpperCase()}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.22,
    shadowRadius: 20,
    elevation: 8,
  },
  inner: {
    backgroundColor: colors.blood,
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    // subtle inner highlight using overlay-like border
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.04)'
  },
  pressedWrapper: { transform: [{ scale: 0.995 }] },
  disabledWrapper: {
    shadowOpacity: 0,
  },
  disabledInner: {
    backgroundColor: colors.panel,
  },
  disabled: { opacity: 0.7 },
  text: { color: colors.white, fontSize: 14, fontWeight: '800', letterSpacing: 1 },
});

import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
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
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView 
        style={styles.container} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Enter player names</Text>
          <Text style={styles.subtitle}>Make sure names are unique.</Text>
        </View>

        <FlatList
          data={names}
          keyExtractor={(_, idx) => String(idx)}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item, index }) => (
            <View style={styles.inputWrapper}>
              <TextInput
                value={item}
                onChangeText={(v) => setName(index, v)}
                style={styles.input}
                autoCapitalize="words"
                autoCorrect={false}
                placeholder={`Player ${index + 1}`}
                placeholderTextColor={colors.muted}
              />
            </View>
          )}
        />

        {!isValid && (
          <View style={styles.warningContainer}>
            <Text style={styles.warn}>
              Names must be non-empty and unique.
            </Text>
          </View>
        )}

        <View style={styles.buttonContainer}>
          <PrimaryButton
            title="Assign Roles"
            disabled={!isValid}
            onPress={() => navigation.navigate('AssignedRoles', { playerNames: names.map(n => n.trim()) })}
          />
        </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  header: {
    paddingTop: 20,
    paddingBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 8,
    color: colors.white,
  },
  subtitle: {
    textAlign: 'center',
    opacity: 0.85,
    fontSize: 15,
    color: colors.muted,
  },
  listContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  inputWrapper: {
    marginBottom: 12,
  },
  input: {
    borderWidth: 0,
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 18,
    backgroundColor: colors.panel,
    fontSize: 16,
    color: colors.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  warningContainer: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    marginBottom: 8,
  },
  warn: {
    textAlign: 'center',
    color: colors.warning,
    fontWeight: '700',
    fontSize: 14,
  },
  buttonContainer: {
    paddingTop: 16,
    paddingBottom: 32,
  },
});

import React, { useMemo, useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';
import { PanGestureHandler, GestureHandlerRootView, State } from 'react-native-gesture-handler';
import colors from '../theme/colors';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import PrimaryButton from '../components/PrimaryButton';
import { assignRoles } from '../utils/roles';
import type { PlayerRole, Role } from '../types/game';
import RoleIllustration from '../components/RoleIllustration';

type Props = NativeStackScreenProps<RootStackParamList, 'AssignedRoles'>;

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const CURTAIN_HEIGHT = SCREEN_HEIGHT * 0.7;

export default function AssignedRolesScreen({ route, navigation }: Props) {
  const { playerNames } = route.params;

  const assignments: PlayerRole[] = useMemo(() => assignRoles(playerNames), [playerNames]);

  const [index, setIndex] = useState(0);
  const [hasPeeked, setHasPeeked] = useState(false);
  const [showRoleColor, setShowRoleColor] = useState(false);
  const translateY = useRef(new Animated.Value(0)).current;
  const colorReveal = useRef(new Animated.Value(0)).current;
  const startY = useRef(0);
  const PEEK_THRESHOLD = 80;
  const COLOR_REVEAL_THRESHOLD = 10;
  const COLOR_REVEAL_DISTANCE = 140;

  const current = assignments[index];
  const isLast = index >= assignments.length - 1;
  const roleColor = colors.roleColors[current.role];

  useEffect(() => {
    translateY.setValue(0);
    colorReveal.setValue(0);
    startY.current = 0;
    setHasPeeked(false);
    setShowRoleColor(false);
  }, [index, translateY, colorReveal]);

  const onGestureEvent = (event: any) => {
    const { translationY } = event.nativeEvent;
    const newValue = startY.current + translationY;
    const clampedValue = Math.max(-CURTAIN_HEIGHT, Math.min(0, newValue));
    translateY.setValue(clampedValue);
    const revealProgress = Math.min(1, Math.max(0, -clampedValue / COLOR_REVEAL_DISTANCE));
    colorReveal.setValue(revealProgress);
    setShowRoleColor(revealProgress > COLOR_REVEAL_THRESHOLD / COLOR_REVEAL_DISTANCE);

    if (clampedValue < -PEEK_THRESHOLD) {
      setHasPeeked(true);
    }
  };

  const onHandlerStateChange = (event: any) => {
    const { state } = event.nativeEvent;
    
    if (state === State.ACTIVE) {
      translateY.stopAnimation((value) => {
        startY.current = value;
      });
    } else if (
      state === State.END ||
      state === State.CANCELLED ||
      state === State.FAILED
      ) {
      startY.current = 0;
      setShowRoleColor(false);
      Animated.timing(colorReveal, {
        toValue: 0,
        duration: 180,
        useNativeDriver: true,
      }).start();
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
        tension: 50,
        friction: 8,
      }).start();
    }
  };

  const nextPlayer = () => {
    translateY.setValue(0);
    startY.current = 0;
    setHasPeeked(false);
    setIndex((i) => Math.min(i + 1, assignments.length - 1));
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={styles.container}>
        <Animated.View
          pointerEvents="none"
          style={[
            styles.colorOverlay,
            {
              backgroundColor: roleColor,
              opacity: colorReveal,
            },
          ]}
        />
        <View style={styles.revealedContent}>
          <RoleIllustration role={current.role} size={140} />
          <Text style={styles.revealedRoleName}>{current.role}</Text>
          <Text style={styles.revealedHint}>Keep it secret!</Text>
        </View>

        <PanGestureHandler
          onGestureEvent={onGestureEvent}
          onHandlerStateChange={onHandlerStateChange}
          activeOffsetY={[-10, 10]}
        >
          <Animated.View
            style={[
              styles.curtain,
              {
                transform: [
                  {
                    translateY: translateY,
                  },
                ],
              },
            ]}
          >
            <View style={styles.curtainHandle}>
              <View style={styles.handleBar} />
            </View>
            <View style={styles.curtainContent}>
              <Text style={styles.top}>Pass the phone to:</Text>
              <View style={styles.nameRow}>
                <View
                  style={[
                    styles.accent,
                    { backgroundColor: showRoleColor ? roleColor : colors.background },
                  ]}
                />
                <Text style={styles.name}>{current.name}</Text>
              </View>
              <Text style={styles.dragHint}>Drag up to reveal your role</Text>
            </View>
          </Animated.View>
        </PanGestureHandler>

        <View style={styles.bottomControls}>
          {!isLast ? (
            <PrimaryButton
              title="Next Player"
              onPress={nextPlayer}
              disabled={!hasPeeked}
            />
          ) : (
            <>
              <PrimaryButton
                title="Finish"
                onPress={() => navigation.popToTop()}
                disabled={!hasPeeked}
              />
              <View style={{ height: 10 }} />
              <Text style={styles.smallNote}>
                V1 ends here. Next versions will add night/day flow and voting. (not in this PR)
              </Text>
            </>
          )}
          <View style={{ height: 14 }} />
          <Text style={styles.progress}>
            Player {index + 1} / {assignments.length}
          </Text>
        </View>
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.panel,
  },
  colorOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  revealedContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  revealedRoleName: {
    fontSize: 48,
    fontWeight: '900',
    color: colors.white,
    marginTop: 30,
    letterSpacing: 1,
    textAlign: 'center',
  },
  revealedHint: {
    fontSize: 16,
    color: colors.white,
    opacity: 0.9,
    marginTop: 20,
    textAlign: 'center',
  },
  curtain: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: CURTAIN_HEIGHT,
    backgroundColor: colors.background,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 10,
  },
  curtainHandle: {
    alignItems: 'center',
    paddingTop: 12,
    paddingBottom: 8,
  },
  handleBar: {
    width: 40,
    height: 4,
    backgroundColor: colors.muted,
    opacity: 0.5,
    borderRadius: 2,
  },
  curtainContent: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  top: {
    textAlign: 'center',
    fontSize: 16,
    opacity: 0.8,
    color: colors.muted,
    marginBottom: 20,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },
  accent: {
    width: 8,
    height: 8,
    borderRadius: 8,
    marginRight: 10,
  },
  name: {
    textAlign: 'center',
    fontSize: 42,
    fontWeight: '900',
    color: colors.white,
    letterSpacing: 0.5,
  },
  dragHint: {
    fontSize: 14,
    color: colors.muted,
    opacity: 0.7,
    marginTop: 20,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  bottomControls: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    paddingBottom: 40,
    backgroundColor: 'transparent',
  },
  progress: {
    textAlign: 'center',
    opacity: 0.6,
    color: colors.muted,
    fontSize: 12,
  },
  smallNote: {
    textAlign: 'center',
    opacity: 0.6,
    color: colors.muted,
    fontSize: 11,
  },
});

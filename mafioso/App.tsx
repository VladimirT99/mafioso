import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import colors from './src/theme/colors';

import StartNewGameScreen from './src/screens/StartNewGameScreen';
import PlayerCountScreen from './src/screens/PlayerCountScreen';
import PlayerNamesScreen from './src/screens/PlayerNamesScreen';
import AssignedRolesScreen from './src/screens/AssignedRolesScreen';

export type RootStackParamList = {
  StartNewGame: undefined;
  PlayerCount: undefined;
  PlayerNames: { playerCount: number };
  AssignedRoles: { playerNames: string[] };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="StartNewGame"
        screenOptions={{
          headerTitleAlign: 'center',
          contentStyle: { backgroundColor: colors.background },
          headerStyle: { backgroundColor: colors.panel },
          headerTintColor: colors.white,
        }}
      >
        <Stack.Screen name="StartNewGame" component={StartNewGameScreen} options={{ title: 'Mafioso' }} />
        <Stack.Screen name="PlayerCount" component={PlayerCountScreen} options={{ title: 'Number of Players' }} />
        <Stack.Screen name="PlayerNames" component={PlayerNamesScreen} options={{ title: 'Player Names' }} />
        <Stack.Screen name="AssignedRoles" component={AssignedRolesScreen} options={{ title: 'Assigned Roles' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

import { NavigationContainer } from '@react-navigation/native';
import { View, Text } from 'react-native';
import { BottomTabNavigator } from './presentation/navigators/BottomTabNavigator';

export const Main = () => {
  return (
    <NavigationContainer>
      <BottomTabNavigator />
    </NavigationContainer>
  );
};

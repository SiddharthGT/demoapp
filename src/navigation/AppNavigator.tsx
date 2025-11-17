import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import OnBoarding from '../screens/OnBoarding';
import OnBoarding2 from '../screens/OnBoarding2';
import PhoneField from '../screens/PhoneField';
import AcceptedUsersScreen from '../screens/Accepted';
import RejectedUsersScreen from '../screens/Rejected';
const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name='OnBoarding' component={OnBoarding} />
        <Stack.Screen name='OnBoarding2' component={OnBoarding2} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name='PhoneField' component={PhoneField} />
        <Stack.Screen name='Home' component={HomeScreen} />
        <Stack.Screen name='Accepted' component={AcceptedUsersScreen} />
        <Stack.Screen name='Rejected' component={RejectedUsersScreen} />

      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;

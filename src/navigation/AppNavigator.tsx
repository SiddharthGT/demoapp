import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import LoginScreen from '../screens/LoginScreen';
import SignupScreen from '../screens/SignupScreen';
import OTPScreen from '../screens/OTPScreen';
import UserInfoScreen from '../screens/UserInfoScreen';
import HomeScreen from '../screens/HomeScreen';
import OnBoarding from '../screens/OnBoarding';
import OnBoarding2 from '../screens/OnBoarding2';
import PhoneField from '../screens/PhoneField';
import OTPscreen2 from '../screens/OTPscreen2';
import InfoScreen from '../screens/InfoScreen';
import AddressScreen from '../screens/AddressScreen';
import LoanList from '../screens/LoanList';
const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name='LoanList' component={LoanList} />
        <Stack.Screen name='OnBoarding' component={OnBoarding} />
        <Stack.Screen name='OnBoarding2' component={OnBoarding2} />
        <Stack.Screen name='PhoneField' component={PhoneField} />
        <Stack.Screen name="OTPscreen2" component={OTPscreen2} />
        <Stack.Screen name="Info" component={InfoScreen} />
        <Stack.Screen name="Address" component={AddressScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="OTP" component={OTPScreen} />
        <Stack.Screen name="UserInfo" component={UserInfoScreen} />
        <Stack.Screen name='Home' component={HomeScreen} />
        

      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;

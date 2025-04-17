import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons'; // Importing Material Icons
// Import screens
import HomeScreen from '../screens/HomeScreen';


const Tab = createBottomTabNavigator();



const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarIcon: ({color, size}) => {
          let iconName;

          switch (route.name) {
            case 'Home':
              iconName = 'home';
              break;
            case 'Events':
              iconName = 'event';
              break;
            case 'Gallery':
              iconName = 'photo';
              break;
            case 'SadhnaChart':
              iconName = 'temple-buddhist';
              break;
            case 'Donation':
              iconName = 'currency-rupee';
              break;
            default:
              iconName = 'help';
              break;
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: styles.activeTintColor.color,
        tabBarInactiveTintColor: styles.inactiveTintColor.color,
        tabBarStyle: styles.tabBar,
      })}>
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{headerShown: false}}
      />

    </Tab.Navigator>
  );
};

export default BottomTabNavigator;

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#ffffff', // Background color of the bottom bar
    borderTopWidth: 0.5, // Border to separate from content
    borderTopColor: '#ddd', // Border color
    paddingTop: 5, // Padding to give space for the icons
    paddingBottom: 5, // Padding to give space for the icons
    height: 65, // Adjust height for more stylish look
    borderRadius: 10, // Rounded corners for the tab bar
    shadowColor: '#000', // Shadow color
    shadowOpacity: 0.1, // Shadow opacity
    shadowRadius: 10, // Shadow radius
    shadowOffset: {width: 0, height: 5}, // Shadow offset
    elevation: 5, // For Android shadow
  },
  activeTintColor: {
    color: '#880C34', // Active icon color
  },
  inactiveTintColor: {
    color: '#888', // Inactive icon color
  },
});

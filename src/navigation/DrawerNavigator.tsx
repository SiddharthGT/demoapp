import React, { useEffect, useState } from 'react';
import { DrawerContentComponentProps } from '@react-navigation/drawer';
import { NavigationContainer } from "@react-navigation/native";

import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList } from "@react-navigation/drawer";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

import Icon from 'react-native-vector-icons/MaterialIcons';

// Custom Drawer Component


const CustomDrawer = (props: DrawerContentComponentProps) => {
    const { navigation } = props;    
    return (
      <DrawerContentScrollView {...props} contentContainerStyle={styles.drawerContainer}>
        <View style={styles.profileSection}>      
          <Text style={styles.profileName}>name</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Icon name="phone-android" size={14} color="white" />
          
          <Text style={styles.profileEmail}>phone no</Text>
          </View>

          <TouchableOpacity style={styles.profileButton} onPress={() => navigation.navigate('Edit')}>
            <Text style={styles.profileButtonText}>View & Edit Profile</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.menuItems}>
          <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('BottomTabs', { screen: 'Home' })}>
            <Image source={require("../../assets/Icons/homeicon.png")} style={styles.menuIcon} />
            <Text style={styles.menuItemText}>Home</Text>
          </TouchableOpacity>
          </View>
        <TouchableOpacity style={styles.logoutButton} >
          <View style={{ flexDirection: "row" }}>
            <Icon name="logout" size={22} color="#ff0000" />
            <Text style={styles.logoutText}>Logout</Text>
          </View>
        </TouchableOpacity>

      </DrawerContentScrollView>
    );
  };

  const styles = StyleSheet.create({
    drawerContainer: {
      flex: 1,
      backgroundColor: '#FFFFFF',
      padding: 20,
    },
    profileSection: {
      // alignItems: 'center',
      marginBottom: 20,
      backgroundColor: '#09427B',
      padding: 20,
      borderRadius: 10,
    },
    profileImage: {
      width: 80,
      height: 80,
      borderRadius: 40,
      marginBottom: 10,
    },
    profileName: {
      fontSize: 18,
      fontWeight: 'bold',
      // paddingBottom: 2,
      color: '#FFFFFF',
    },
    profileEmail: {
      fontSize: 14,
      color: '#FFFFFF',
      marginBottom: 10,
      paddingTop: 8,

    },
    profileButton: {
      backgroundColor: '#00C4CC',
      paddingVertical: 5,
      paddingHorizontal: 10,
      width: '50%',
      borderRadius: 5,
    },
    profileButtonText: {
      color: '#FFFFFF',
      fontSize: 12,
    },
    menuItems: {
      marginTop: 20,
    },
    menuItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 10,
      borderBottomWidth: 1,
      borderBottomColor: '#E0E0E0',
    },
    menuIcon: {
      width: 20,
      height: 20,
      marginRight: 10,
    },
    menuItemText: {
      fontSize: 16,
      color: '#000000',
      marginLeft:5,
    },
    logoutButton: {
      backgroundColor: '#09427B',
      padding: 10,
      borderRadius: 5,
      marginTop: 20,
      alignItems: 'center',
    },
    logoutText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: 'bold',
    },
    placeholder: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });

export default CustomDrawer;
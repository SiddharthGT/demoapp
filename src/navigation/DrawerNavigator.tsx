import React, {useState, useEffect} from 'react';
import {createDrawerNavigator} from '@react-navigation/drawer';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import axios from 'axios';
import {
  getAuthToken,
  getCustomerId,
  getRefreshToken,
  saveRefreshToken,
  clearAuthData,
} from '../config/authService';
import BottomTabNavigator from './BottomTabNavigator';
import {fontPopBold} from '../config/constants';

const Drawer = createDrawerNavigator();

const CustomDrawerContent = ({navigation}) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [logoutLoading, setLogoutLoading] = useState(false);

  const handleLogout = async () => {
    setLogoutLoading(true); // Set loading state for logout
    try {
      const authToken = await getAuthToken(); // Retrieve the auth token
      const refresh_token = await getRefreshToken(); // Retrieve the refresh token

      if (!authToken) {
        console.log('Error: Auth token is missing.');
        setLogoutLoading(false);
        return;
      }

      // Make the logout request using the auth token
      const response = await axios.post(
        'https://iskcon.ionenergyinfra.com/api/customers/logout/',
        {refresh_token}, // Include the refresh token
        {
          headers: {Authorization: `Bearer ${authToken}`}, // Use authToken here
        },
      );

      if (
        response.status === 200 &&
        response.data.message === 'Logout successful'
      ) {
        console.log('Logout successful.');
        await clearAuthData(); // Clear auth data
        navigation.navigate('Login'); // Navigate to login screen
      } else {
        console.log('Error: Logout failed.', response.data);
      }
    } catch (error) {
      console.error('Error logging out:', error);
    } finally {
      setLogoutLoading(false); // Hide loading spinner
    }
  };

  useEffect(() => {
    const fetchUserProfile = async () => {
      setLoading(true);
      try {
        const token = await getAuthToken(); // Retrieve token
        const customerId = await getCustomerId(); // Retrieve customerId
        if (!token || !customerId) {
          Alert.alert('Error', 'Authentication details are missing.');
          setLoading(false); // Stop loading if no token or customerId
          return;
        }

        const response = await axios.get(
          `https://iskcon.ionenergyinfra.com/api/customers/${customerId}`,
          {headers: {Authorization: `Bearer ${token}`}},
        );

        console.log('Full API Response:', response); // Log the full response
        console.log('Response Data:', response.data); // Log the response data

        if (response.status === 200) {
          // Store only name and profile_image from response
          const {name, profile_image} = response.data.data.user;
          setUser({name, profile_image});
        } else {
          Alert.alert('Error', 'Failed to load profile data.');
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
        Alert.alert('Error', 'Failed to load profile data.');
      } finally {
        setLoading(false); // Stop loading when done
      }
    };

    fetchUserProfile();
  }, []);

  if (loading) {
    return <ActivityIndicator size="large" color="#0000ff" />;
  }

  return (
    <>
      <View style={styles.drawerContainer}>
        {/* Profile Section */}
        {user && (
          <View style={styles.profileContainer}>
            {/* Display profile image or a placeholder */}
            <Image
              source={
                user.profile_image
                  ? {uri: user.profile_image}
                  : require('../../../assets/images/main_logo.png') // Placeholder if no profile image
              }
              style={styles.profileImage}
            />
            {/* Display username */}
            <Text style={styles.profileName}>{user.name}</Text>
          </View>
        )}

        {/* Menu Items */}
        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => navigation.navigate('Editprofile')}>
          <Icon name="person" size={28} color="#880C34" style={styles.icon} />
          <Text style={styles.menuText}>My Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => navigation.navigate('About')}>
          <Icon name="info" size={28} color="#880C34" style={styles.icon} />
          <Text style={styles.menuText}>About Us</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => navigation.navigate('Blogs')}>
          <Icon
            name="newspaper"
            size={28}
            color="#880C34"
            style={styles.icon}
          />
          <Text style={styles.menuText}>News</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => navigation.navigate('Help')}>
          <Icon
            name="support-agent"
            size={28}
            color="#880C34"
            style={styles.icon}
          />
          <Text style={styles.menuText}>Support & Help</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => navigation.navigate('Privacy')}>
          <Icon name="policy" size={28} color="#880C34" style={styles.icon} />
          <Text style={styles.menuText}>Privacy Policy</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => navigation.navigate('Terms')}>
          <Icon
            name="description"
            size={28}
            color="#880C34"
            style={styles.icon}
          />
          <Text style={styles.menuText}>Terms & Condition</Text>
        </TouchableOpacity>

        {/* Log Out Section */}
      </View>
      <View>
        <TouchableOpacity
          style={[styles.menuItem, styles.logoutItem]}
          onPress={handleLogout}>
          <Icon name="logout" size={28} color="#fff" style={styles.icon} />
          <Text style={styles.logoutText}>Log out</Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      drawerContent={props => <CustomDrawerContent {...props} />}
      screenOptions={{headerShown: false}}>
      <Drawer.Screen
        name="Drawer"
        component={BottomTabNavigator}
        options={{
          headerShown: false,
        }}
      />
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;

const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  profileContainer: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop: Platform.OS === 'ios' ? 40 : 20,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10,
  },
  profileName: {
    color: '#880C34',
    fontSize: 18,
    fontWeight: 'bold',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    fontFamily: fontPopBold,
    paddingVertical: 15,
  },
  icon: {
    marginRight: 15,
  },
  menuText: {
    color: '#880C34',
    fontFamily: fontPopBold,

    fontSize: 16,
  },
  logoutItem: {
    marginTop: 'auto',
    backgroundColor: '#880C34',
  },
  logoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

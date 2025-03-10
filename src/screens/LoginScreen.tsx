import React from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import {NavigationProp} from '@react-navigation/native';

const LoginScreen = ({navigation}: {navigation: NavigationProp<any>}) => {
  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/images/logo.png')}
        style={styles.biglogo}
      />
      <View style={styles.inputContainer}>
        <Image
          source={require('../../assets/images/Mail.png')}
          style={styles.icon}
        />
        <TextInput
          style={styles.input}
          placeholder="abc@email.com"
          keyboardType="email-address"
          placeholderTextColor="#888"
        />
      </View>
      <View style={styles.inputContainer}>
        <Image
          source={require('../../assets/images/Lock.png')}
          style={styles.icon}
        />
        <TextInput
          style={styles.input}
          placeholder="Your Password"
          secureTextEntry
          placeholderTextColor="#888"
        />
      </View>
      <Text>Forgot Password?</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Signup')}>
        <Text style={styles.buttonText}>LOG IN</Text>
      </TouchableOpacity>
      <Text style={styles.subText}>
        Don't have an account?{' '}
        <Text onPress={() => navigation.navigate('Signup')}>Sign Up</Text>
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  mainlogo: {
    justifyContent: 'center', // Aligns content vertically
    alignItems: 'center', // Aligns content horizontally
    width: 314,
    height: 269,
    marginVertical: 250,
  },
  biglogo: {
    width: 314,
    height: 269,
    resizeMode: 'contain',
    marginVertical: 2,
  },
  logo: {
    width: 302.01,
    height: 205,
    resizeMode: 'contain',
    marginVertical: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    paddingHorizontal: 20,
    marginVertical: 10,
    width: 317,
    height: 56,
    backgroundColor: '#fff',
  },
  inputpassword: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    paddingHorizontal: 20,
    marginTop: 60,
    width: 317,
    height: 56,
    backgroundColor: '#fff',
  },
  icon: {
    width: 24,
    height: 24,
    marginRight: 10,
    resizeMode: 'contain',
  },
  SendOTP: {
    backgroundColor: '#006997',
    borderRadius: 10,
    width: 299,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 50,
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#006997',
    borderRadius: 10,
    width: 299,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'fonts.regular',
  },
  otptext: {
    color: '#006997',
    fontSize: 16,
    marginTop: 10,
    alignSelf: 'flex-end',
    fontFamily: 'fonts.ptsans',
    marginRight: 60,
    marginBottom: 20,
  },
  linktext: {
    color: '#0077b6',
    fontWeight: 'bold',
  },
  inputuser: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    paddingHorizontal: 20,
    marginVertical: 10,
    width: 317,
    height: 56,
    backgroundColor: '#fff',
    marginTop: 80,
  },
  text: {
    fontSize: 24,
    fontWeight: '300',
    color: 'white',
  },
  subText: {
    fontSize: 16,
    color: 'gray',
    marginTop: 10,
  },
});

export default LoginScreen;

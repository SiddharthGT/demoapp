import React from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useState} from 'react';
import axios from 'axios';
import {NavigationProp} from '@react-navigation/native';

const LoginScreen = ({navigation}: {navigation: NavigationProp<any>}) => {
  const [ phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [validationErrors, setValidationErrors] = useState<{
  phone_no?: string;
  password?: string;
}>({});
  const validateInputs = () => {
    const errors: {phone_no?: string; password?: string} = {};
    if (!phone.trim()) errors.phone_no = 'Phone number is required.';
    else if (phone.trim().length < 10)
      errors.phone_no = 'Phone number must be at least 10 digits.';
    if (!password.trim()) errors.password = 'Password is required.';
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleLogin = async () => {
    
    if (!validateInputs()) return;
    setIsLoading(true);
    try {
      const response = await axios.post(
        'http://192.168.10.4:8000/login_password/',
        {
          phone_number: phone,
          password: password,
        },
      );
      if (response.status === 200) {
        console.log('Login successful');
        navigation.navigate('Home');
        navigation.reset({
          index: 0,
          routes: [{name: 'Home'}],
        });
      }
    }
    catch (error: any) {
      console.error('Login error:', error);
      setError(
        error.response?.status === 400
          ? 'Invalid phone number or password.'
          : 'Login failed. Please try again.',
      );
    } finally {
      setIsLoading(false);
    }
  }
  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/images/logo.png')}
        style={styles.biglogo}
      />
      <View style={styles.inputContainer}>
        <Icon name="local-phone" size={24} color="black" />
        <TextInput
          style={styles.input}
          placeholder="Enter the Phone Number"
          keyboardType="phone-pad"
          placeholderTextColor="#888"
          maxLength={11}
          value={phone}
          onChangeText={text => {
            setPhone(text);
            setError('');
          }}
        />

      </View>
      {validationErrors?.phone_no && (
        <Text style={{color: 'red', marginBottom: 10}}>
          {validationErrors.phone_no}
        </Text>
      )}
      <View style={styles.inputContainer}>
       <Icon name="lock" size={24} color="black" />
        <TextInput
          style={styles.input}
          placeholder="Your Password"
          secureTextEntry
          placeholderTextColor="#888"
          value={password}
          onChangeText={text => {
            setPassword(text);
            setError('');
          }}
        />
      </View>
      {validationErrors?.password && (
        <Text style={{color: 'red', marginBottom: 10}}>
          {validationErrors.password}
        </Text>
      )}
      <Text>Forgot Password?</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={handleLogin}>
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
    paddingHorizontal: 10,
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

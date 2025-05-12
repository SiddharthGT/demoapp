import React, { useState } from "react";
import { NavigationProp } from "@react-navigation/native";
import { View, Text, TouchableOpacity, Image, StyleSheet, TextInput, ActivityIndicator } from "react-native";
import axios from "axios";
import Icon from 'react-native-vector-icons/MaterialIcons';

const PhoneField = ({ navigation }: { navigation: NavigationProp<any> }) => {
  const [phone, setPhone] = useState('');
  const [signupError, setSignupError] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [validationErrors, setValidationErrors] = useState<{ phone?: string; }>({});
  const validateInputs = () => {
    const errors: { phone?: string } = {};

    if (!phone.trim()) {
      errors.phone = 'Phone number is required.';
    } else if (phone.trim().length < 10) {
      errors.phone = 'Phone number must be at least 10 digits.';
    }

    setValidationErrors(errors); // ← This updates the error message in the UI

    return Object.keys(errors).length === 0;
  };
  const handleRegister = async () => {

    if (!validateInputs()) return;
    setIsLoading(true);
    try {
      const response = await axios.post('http://192.168.10.4:8000/customer/register/', {
        phone_number: phone,
      })
      if (response.status === 200) {
        console.log('Phone number registered successfully');
        console.log("response", response.data.data);
        
        navigation.navigate('OTPscreen2');
        navigation.reset({
          index: 0,
          routes: [{ name: 'OTPscreen2', params: { phone } }],
        });
      }
    }
    catch (error: any) {
      console.error('Signup error:', error);
      setSignupError(
        error.response?.status === 400
          ? 'Details already exist.'
          : 'Signup failed. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }


  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.arrowbtn}>
        <Image source={require('../../assets/images/arrowback.png')} style={styles.arrow} />
      </TouchableOpacity>
      <Text style={styles.phonetxt1}>Phone Number</Text>
      <Text style={styles.subtxt}>This would be securely used to verify your identity.</Text>
      <View style={styles.inputContainer}>
        <Icon name="local-phone" size={24} color="black" />
        <TextInput
          style={styles.input}
          placeholder="Input 11 digit Phone Number"
          keyboardType="phone-pad"
          placeholderTextColor="#888"
          maxLength={11}
          value={phone}
          onChangeText={(text) => {
            setPhone(text);
            setError('');
          }}
        />
        {/* <Image
                      source={require('../../assets/images/Vector.png')}
                      style={styles.icon}
                    /> */}

      </View>
      {validationErrors.phone && <Text style={{ color: 'red', textAlign: "center" }}>{validationErrors.phone}</Text>}
      {/* <Text style={styles.smalltxt}>Helper text for status and guidance</Text> */}
      <TouchableOpacity style={styles.btn2} onPress={handleRegister}>
        {isLoading ? <ActivityIndicator color='#fff' /> :
          <Text style={styles.btntxt}>Login</Text>}
      </TouchableOpacity>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    // top: 30,
  },
  arrow: {

    width: 20,
    height: 20,
  },
  arrowbtn: {
    position: 'absolute',
    top: 10,
    left: 10,
  },
  phonetxt1: {
    width: 162,
    height: 29,
    fontSize: 24,
    fontWeight: 700,
    left: 40,
    color: "#213C67",
    marginTop: 50,
  },
  subtxt: {
    marginVertical: 10,
    color: "#213C67",
    marginHorizontal: 40,
    width: 334,
    height: 21,
    fontSize: 16,
    fontWeight: 400,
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
    marginHorizontal: 40,
  },
  icon: {
    width: 20,
    height: 24,
    // marginRight: 10,
    resizeMode: 'contain',
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  smalltxt: {
    fontSize: 16,
    fontWeight: 400,
    width: 200,
    height: 14,
    color: "#E71616",
    marginHorizontal: 50,
  },
  btn2: {
    width: 320,
    height: 48,
    backgroundColor: "#213C67",
    borderRadius: 10,
    marginVertical: 10,
    marginHorizontal: 40,
  },
  btntxt: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: 700,
    textAlign: 'center',
    marginVertical: 11,
    fontFamily: 'Lato',
  },
});

export default PhoneField;
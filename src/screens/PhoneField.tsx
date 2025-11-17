import React, { useState } from "react";
import { NavigationProp } from "@react-navigation/native";
import { View, Text, TouchableOpacity, Image, StyleSheet, TextInput, ActivityIndicator } from "react-native";
import Icon from 'react-native-vector-icons/MaterialIcons';

const PhoneField = ({ navigation }: { navigation: NavigationProp<any> }) => {
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [validationErrors, setValidationErrors] = useState<{name?: string; phone?: string; password?: string; email?: string }>({});
  const validateInputs = () => {
    const errors: { name?: string; phone?: string; password?: string; email?: string } = {};
    if (!name.trim()) {
      errors.name = 'Name is required.';
    }
    if (!phone.trim()) {
      errors.phone = 'Phone number is required.';
    } else if (phone.trim().length < 10) {
      errors.phone = 'Phone number must be at least 10 digits.';
    }
    if (!password.trim()) {
      errors.password = 'Password is required.';
    }
    if (!email.trim()) {
      errors.email = 'Email is required.';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)) {
      errors.email = 'Invalid email address.';
    }
    setValidationErrors(errors); 

    return Object.keys(errors).length === 0;
  };
  const handleRegister = async () => {

    
    try {
    if (!validateInputs()) return;
    else{
      navigation.navigate('Home')
    }
    setIsLoading(true);

    }
    catch (error: any) {
      console.error('Registration error:', error);
    } finally {
      setIsLoading(false);
    }


  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.arrowbtn} onPress={() => navigation.goBack()}>
       <Icon name="arrow-back" size={24} color="black" />
      </TouchableOpacity>
      <Text style={styles.phonetxt1}>User Details</Text>
      <Text style={styles.subtxt}>This would be securely used to verify your identity.</Text>
      <View style={styles.inputContainer}>
        <Icon name="person" size={24} color="black" />
        <TextInput
          style={styles.input}
          placeholder="Name"
          keyboardType="default"
          placeholderTextColor="#888"
          maxLength={100}
          value={name}
          onChangeText={(text) => {
            setName(text);
            setError('');
          }}
        />

      </View>
      {validationErrors.name && <Text style={{ color: 'red', textAlign: "center" }}>{validationErrors.name}</Text>}
      <View style={styles.inputContainer}>
        <Icon name="local-phone" size={24} color="black" />
        <TextInput
          style={styles.input}
          placeholder="Input 11 digit Phone Number"
          keyboardType="phone-pad"
          placeholderTextColor="#888"
          maxLength={10}
          value={phone}
          onChangeText={(text) => {
            setPhone(text);
            setError('');
          }}
        />

      </View>
      {validationErrors.phone && <Text style={{ color: 'red', textAlign: "center" }}>{validationErrors.phone}</Text>}
      <View style={styles.inputContainer}>
              <Icon name="mail" size={24} color="black" />
              <TextInput
                style={styles.input}
                placeholder="Enter the email"
                keyboardType="email-address"
                placeholderTextColor="#888"
                value={email}
                onChangeText={text => {
                  setEmail(text);
                  setError('');
                }}
              />
      
            </View>
      {validationErrors.email && <Text style={{ color: 'red', textAlign: "center" }}>{validationErrors.email}</Text>}
      <View style={styles.inputContainer}>
              <Icon name="lock" size={24} color="black" />
              <TextInput
                style={styles.input}
                placeholder="Enter the Password"
                secureTextEntry
                placeholderTextColor="#888"
                value={password}
                onChangeText={text => {
                  setPassword(text);
                  setError('');
                }}
              />
      
            </View>
      {validationErrors.password && <Text style={{ color: 'red', textAlign: "center" }}>{validationErrors.password}</Text>}
      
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
    marginTop: 20,
    marginLeft: 15,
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
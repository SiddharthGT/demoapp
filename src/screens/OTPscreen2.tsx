import React from "react";
import { useState } from "react";
import { NavigationProp } from "@react-navigation/native";
import { View, Text, TouchableOpacity, Image, StyleSheet, TextInput } from "react-native";
import { CodeField, Cursor, useBlurOnFulfill, useClearByFocusCell } from 'react-native-confirmation-code-field';
import axios from "axios";
const CELL_COUNT = 4;

const OTPScreen2: React.FC<{ navigation: any; route: any }> = ({ navigation, route }) => {
  const { phone } = route.params;   
  const [value, setValue] = useState('');
  const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });
  const [inputvalue, setInputValue] = useState('');
  const [validationErrors, setValidationErrors] = useState<{ value?: string}>({});
  const validateInputs = () => {
    const errors: { value?: string } = {};
  
    if (!value.trim()) errors.value = 'OTP is required.';
    else if (value.trim().length < 4)
      errors.value = 'OTP must be at least 4 digits.';
  
    setValidationErrors(errors); // ✅ important
    return Object.keys(errors).length === 0;
  };

  const sendOTP = async () => {
    if (!validateInputs()) return;
    try {
      const response = await axios.post('http://192.168.10.4:8000/verify_otp/', {
        phone_number: phone,
        otp: value,
      });
      if(response.status === 200) {
        console.log('OTP verified successfully');
        navigation.navigate('Info');
        navigation.reset({
          index: 0,
          routes: [{ name: 'Info', params: { phone } }],
        });
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      
      <Text style={styles.phonetxt1}>Verify your Number</Text>
      <Text style={styles.subtxt}>Please enter the 6 digit code sent to the mobile number below.</Text>
      <Text style={styles.numtext}>+9755236026</Text>
      <Text style={styles.smalltxt2}>Didn’t receive SMS?<Text style={styles.subred}> Resend Code </Text></Text>

      <View style={styles.otpContainer}>
        <CodeField
          ref={ref}
          {...props}
          value={value}
          onChangeText={setValue}
          cellCount={CELL_COUNT}
          rootStyle={styles.codeFieldRoot}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          renderCell={({ index, symbol, isFocused }) => (
            <View
              key={index}
              style={[styles.cell, isFocused && styles.focusCell]}
              onLayout={getCellOnLayoutHandler(index)}>
              <Text style={styles.cellText}>
                {symbol || (isFocused ? <Cursor /> : null)}
              </Text>
            </View>
          )}
        />

      </View>
      {validationErrors.value && (
        <Text style={{color:"red", textAlign:"center"}}>{validationErrors.value}</Text>
      )}
      <TouchableOpacity style={styles.btn2} onPress={sendOTP}>
        <Text style={styles.btntxt}>Verify</Text>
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
    width: 275,
    height: 29,
    fontSize: 24,
    fontWeight: 700,
    left: 40,
    color: "#213C67",
    marginTop: 30,
  },
  subtxt: {
    marginVertical: 10,
    color: "#213C67",
    marginHorizontal: 40,
    width: 320,
    height: 205,
    fontSize: 16,
    fontWeight: 400,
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
    marginHorizontal: 40,
  },
  icon: {
    width: 24,
    height: 24,
    marginRight: 10,
    resizeMode: 'contain',
  },
  input: {
    flex: 1,
    fontSize: 12,
    color: '#000',
  },
  smalltxt: {
    fontSize: 12,
    fontWeight: 400,
    width: 186,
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
    alignContent:"center"
  },
  btntxt: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: 700,
    textAlign: 'center',
    // marginVertical: 10,
    fontFamily: 'Lato',
    justifyContent:"center",
    marginVertical:15 ,
  },
  numtext: {
    fontSize: 20,
    fontWeight: 500,
    color: "#1A1A1A",
    marginHorizontal: 40,
    marginTop: -160,
  },
  smalltxt2: {
    fontSize: 12,
    fontWeight: 400,
    width: 186,
    height: 14,
    color: "#1D3A70",
    marginHorizontal: 40,
    marginTop: 10,
  },
  subred: {
    fontSize: 12,
    fontWeight: 400,
    width: 186,
    height: 14,
    color: "#F56C2A",
  },
  otpContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 30,
    width: 280,
    height: 60,
    marginHorizontal: 55,
  },
  otpInput: {
    width: 48,
    height: 60,
    borderWidth: 2,
    borderRadius: 10,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "bold",
    color: "#000",
    backgroundColor: "#A4A9AE26",
  },
  defaultInput: {
    backgroundColor: "#A4A9AE26",
  },

  filledInput: {
    backgroundColor: "#1D3A70",
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "700",
  },
  codeFieldRoot: { marginTop: 20, justifyContent: 'center',  },
  cell: {
    width: 64,
    height: 70,
    lineHeight: 48,
    fontSize: 24,
    borderWidth: 2,
    borderColor: '#000',
    textAlign: 'center',
    marginHorizontal: 5,
    borderRadius:10,
    alignContent:"center",
    justifyContent:"center"
  },
  cellText: { textAlign: 'center', fontSize: 24 },
  focusCell: {
    borderColor: '#007AFF',
  },
});

export default OTPScreen2;
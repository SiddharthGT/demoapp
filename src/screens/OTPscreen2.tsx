import React from "react";
import { useState } from "react";
import { NavigationProp } from "@react-navigation/native";
import { View, Text, TouchableOpacity, Image, StyleSheet, TextInput } from "react-native";

const OTPscreen2 = ({ navigation }: { navigation: NavigationProp<any> }) => {

    const [inputvalue, setInputValue] = useState('');
    return(
        <View style={styles.container}>
             <TouchableOpacity style={styles.arrowbtn}>
                <Image source={require('../../assets/images/arrowback.png')} style={styles.arrow}/>
            </TouchableOpacity>
            <Text style={styles.phonetxt1}>Verify your Number</Text>
            <Text style={styles.subtxt}>Please enter the 6 digit code sent to the mobile number below.</Text>
            <Text style={styles.numtext}>+9755236026</Text>
            <Text style={styles.smalltxt2}>Didn’t receive SMS?<Text style={styles.subred}> Resend Code </Text></Text>

            <View style={styles.otpContainer}>
                 <TextInput style={[styles.otpInput, inputvalue ? styles.filledInput : styles.defaultInput ]} maxLength={1} keyboardType="number-pad"
                 value={inputvalue}
                 onChange={(event) => setInputValue(event.nativeEvent.text)}                 
                 />
                 <TextInput style={[styles.otpInput, inputvalue ? styles.filledInput : styles.defaultInput ]} maxLength={1} keyboardType="number-pad"
                 value={inputvalue}
                 onChange={(event) => setInputValue(event.nativeEvent.text)}                 
                 />
                 <TextInput style={[styles.otpInput, inputvalue ? styles.filledInput : styles.defaultInput ]} maxLength={1} keyboardType="number-pad"
                 value={inputvalue}
                 onChange={(event) => setInputValue(event.nativeEvent.text)}                 
                 />
                 <TextInput style={[styles.otpInput, inputvalue ? styles.filledInput : styles.defaultInput ]} maxLength={1} keyboardType="number-pad"
                 value={inputvalue}
                 onChange={(event) => setInputValue(event.nativeEvent.text)}                 
                 />
                 
               </View> 
               <TouchableOpacity style={styles.btn2} onPress={() => navigation.navigate('')}>
                    <Text style={styles.btntxt}>Verify</Text>    
                </TouchableOpacity>

        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        top: 30,
      },
      arrow:{
        
        width: 20,
        height: 20,
      },
      arrowbtn:{
        position:'absolute',
        top:10,
        left:10,
      },    
      phonetxt1:{
        width:275,
        height:29,
        fontSize:24,
        fontWeight:700,
        left: 40,
        color:"#213C67",
        marginTop: 50,
      },
      subtxt:{
        marginVertical:10,
        color:"#213C67",
        marginHorizontal:40,
        width:320,
        height: 205,
        fontSize:16,
        fontWeight:400,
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
      smalltxt:{
        fontSize: 12,
        fontWeight: 400,
        width: 186,
        height:14,
        color:"#E71616",
        marginHorizontal:50,
      },
      btn2:{
        width:320,
        height: 48,
        backgroundColor:"#213C67",
        borderRadius: 10,
        marginVertical: 10,
        marginHorizontal: 40,
      },
      btntxt:{
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: 700,
        textAlign: 'center',
        marginVertical: 10,
        fontFamily:'Lato',
      },
      numtext:{
        fontSize:20,
        fontWeight:500,
        color:"#1A1A1A",
        marginHorizontal:40,
        marginTop: -160,
      },
      smalltxt2:{
        fontSize: 12,
        fontWeight: 400,
        width: 186,
        height:14,
        color:"#1D3A70",
        marginHorizontal:40,
        marginTop: 10,
      },
      subred:{
        fontSize: 12,
        fontWeight: 400,
        width: 186,
        height:14,
        color:"#F56C2A",
      },
      otpContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginVertical: 30,
        width: 280,
        height: 60,
        marginHorizontal: 60,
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
});

export default OTPscreen2;
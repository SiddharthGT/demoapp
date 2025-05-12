import React,{useState} from "react";
import { NavigationProp } from "@react-navigation/native";
import { View, Text, TouchableOpacity, Image, StyleSheet, TextInput } from "react-native";
import axios from "axios";

const PhoneField = ({ navigation }: { navigation: NavigationProp<any> }) => {
  const [phone, stePhone] = useState('');
  

    return(
        <View style={styles.container}>
            <TouchableOpacity style={styles.arrowbtn}>
                <Image source={require('../../assets/images/arrowback.png')} style={styles.arrow}/>
            </TouchableOpacity>
            <Text style={styles.phonetxt1}>Phone Number</Text>
            <Text style={styles.subtxt}>This would be securely used to verify your identity.</Text>
            <View style={styles.inputContainer}>
                    <Image
                      source={require('../../assets/images/phonecall.png')}
                      style={styles.icon}
                    />
                    <TextInput
                      style={styles.input}
                      placeholder="Input 11 digit Phone Number"
                      keyboardType="phone-pad"
                      placeholderTextColor="#888"
                      maxLength={11}
                    />
                    {/* <Image
                      source={require('../../assets/images/Vector.png')}
                      style={styles.icon}
                    /> */}

            </View>
            {/* <Text style={styles.smalltxt}>Helper text for status and guidance</Text> */}
             <TouchableOpacity style={styles.btn2} onPress={() => navigation.navigate('OTPscreen2')}>
                            <Text style={styles.btntxt}>Login</Text>    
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
        width:162,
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
        width:334,
        height: 21,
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
        width: 20,
        height: 24,
        // marginRight: 10,
        resizeMode: 'contain',
      },
      input: {
        flex: 1,
        fontSize: 14,
        color: '#000',
      },
      smalltxt:{
        fontSize: 12,
        fontWeight: 400,
        width: 200,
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
});

export default PhoneField;
import React from "react";
import { NavigationProp } from "@react-navigation/native";
import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";

const OnBoarding = ({ navigation }: { navigation: NavigationProp<any> }) => {
    return(
        <View style={styles.container}>
            <Image source={require('../../assets/images/logo.png')} style={styles.logo} />
            <Image source={require('../../assets/images/Group.png')} style={styles.logo}/>

            <Text style={styles.text}>Convenient Personal  Loans</Text> 
            <Text style={styles.subtext}>Whether you’re employed or run your own business, our loans of up to ₦200,000 can help you meet your needs conveniently</Text> 
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('PhoneField')}>
                <Text style={styles.btntxt}>Register Now</Text>    
            </TouchableOpacity> 
            <TouchableOpacity style={styles.btn2} onPress={() => navigation.navigate('Login')}>
                <Text style={styles.btntxt}>Login</Text>    
            </TouchableOpacity>

        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'flex-start',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
      },
      logo: {
        width: 302.01,
        height: 205,
        resizeMode: 'contain',
        marginVertical: 10,
        marginHorizontal: 50,
      },

      text:{
        color: "#0B0A0A",
        fontSize: 24,
        fontWeight: 700,
        // width:294,
        height: 29,
        marginTop:30,
        textAlign: 'center',
        fontFamily:'Lato', 
      },
      subtext:{
        width:280,
        height: 63,
        fontWeight:400,
        fontSize: 14,
        textAlign: 'center',
        color: "#0B0A0A",
        fontFamily:'Lato',
        marginTop:10,
        marginBottom: 10,
      },
      button:{
        width:320,
        height: 55,
        backgroundColor:"#2BAAD8",
        borderRadius: 10,
        marginVertical: 10,
      },
      btntxt:{
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: 700,
        textAlign: 'center',
        // marginVertical: 10,
        // fontFamily:'Lato',
        marginVertical:18
      },
      btn2:{
        width:320,
        height: 55,
        backgroundColor:"#213C67",
        borderRadius: 10,
        marginVertical: 10,
        alignContent:"center",
      },

});

export default OnBoarding;
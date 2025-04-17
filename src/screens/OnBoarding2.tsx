import React from "react";
import { NavigationProp } from "@react-navigation/native";
import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";

const OnBoarding2 = ({ navigation }: { navigation: NavigationProp<any> }) => {
    return(
        <View style={styles.container}>
            <Image source={require('../../assets/images/logo.png')} style={styles.logo} />
            <Image source={require('../../assets/images/group2.png')} style={styles.logo}/>

            <Text style={styles.text}>Easy Payment Online</Text> 
            <Text style={styles.subtext}>Make your payment experience more better today. No additional admin fee</Text> 
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Login')}>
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
        fontSize: 20,
        fontWeight: 700,
        width:294,
        height: 29,
        marginVertical:30,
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
        marginBottom: 10,
      },
      button:{
        width:320,
        height: 48,
        backgroundColor:"#2BAAD8",
        borderRadius: 10,
        marginVertical: 10,
      },
      btntxt:{
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: 700,
        textAlign: 'center',
        marginVertical: 10,
        fontFamily:'Lato',
      },
      btn2:{
        width:320,
        height: 48,
        backgroundColor:"#213C67",
        borderRadius: 10,
        marginVertical: 10,
      },

});

export default OnBoarding2;
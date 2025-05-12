import React,{useState} from "react";
import {View, Text, TouchableOpacity, Image, StyleSheet, TextInput} from "react-native";
import Icon from 'react-native-vector-icons/MaterialIcons';
import axios from "axios";
import {NavigationProp} from "@react-navigation/native";

const LoanList = ({ navigation }: { navigation: NavigationProp<any> }) => {
    return(
        <View style={styles.container}>
            <TouchableOpacity style={styles.arrowbtn} onPress={() => navigation.goBack()}>
                <Image source={require('../../assets/images/arrowback.png')} style={styles.arrow} />
            </TouchableOpacity>
            <Text style={styles.phonetxt1}>Loan List</Text>
            <View style={{flexDirection:"row",borderWidth:0.5, borderColor:'#6B698E', marginTop: 10, marginHorizontal: 20, paddingHorizontal:20,paddingVertical:10,borderRadius:10}} >
                <Icon name="real-estate-agent" size={30} color="#213C67" />
                <Text style={{fontSize:20, fontWeight:"600"}}>Loan Offer</Text>
                <Text>Loan Descript text are display here.Loan Descript text are display here.Loan Descript text are display here.Loan Descript text are display here.</Text>
            </View>
            
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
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
        fontSize: 16,
        color: '#6B698E',
        marginTop: 10,
        marginLeft: 20,
    },
    inputContainer:{
        flexDirection:'row',
        alignItems:'center',
        borderWidth:1,
        borderColor:'#6B698E',
        borderRadius:5,
        paddingHorizontal:10,
        marginTop:20,
        marginLeft:20,
    }
});

export default LoanList;
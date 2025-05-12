import React from "react";
import { NavigationProp } from "@react-navigation/native";
import { View, Text, TouchableOpacity, Image, StyleSheet, TextInput } from "react-native";
import Icon from 'react-native-vector-icons/MaterialIcons';

const InfoScreen = ({ navigation }: { navigation: NavigationProp<any> }) => {
    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.arrowbtn}>
                <Image source={require('../../assets/images/arrowback.png')} style={styles.arrow} />
            </TouchableOpacity>
            <Text style={styles.phonetxt1}>Personal Details</Text>
            <Text style={styles.subtxt}>Enter your details as they appear on your legal documents</Text>
            <View style={styles.inputContainer}>
            <Icon name="person" size={22} color="#6B698E" />
                <TextInput
                    placeholder="Full Name"
                    keyboardType="default"
                    placeholderTextColor="#6B698E"
                />
            </View>
            <View style={styles.inputContainer1}>
            <Icon name="mail" size={22} color="#6B698E" />
                <TextInput
                    placeholder="abc@gmail.com"
                    keyboardType="email-address"
                    placeholderTextColor="#6B698E"
                />
            </View>
            <View style={styles.inputContainer1}>
            <Icon name="calendar-month" size={22} color="#6B698E" />
                <TextInput
                    placeholder="DD/MM/YYYY"
                    keyboardType="phone-pad"
                    placeholderTextColor="#6B698E"
                />
            </View>
            <TouchableOpacity style={styles.btn2} onPress={() => navigation.navigate('Address')}>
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
        marginTop: 50,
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
        width: 320,
        height: 56,
        backgroundColor: '#fff',
        marginHorizontal: 40,
        marginTop: -120,
    },
    inputContainer1: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 12,
        paddingHorizontal: 20,
        marginVertical: 10,
        width: 320,
        height: 56,
        backgroundColor: '#fff',
        marginHorizontal: 40,
        marginTop: 10,
    },
    icon: {
        width: 24,
        height: 24,
        marginRight: 10,
        resizeMode: 'contain',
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
        fontSize: 16,
        fontWeight: 700,
        textAlign: 'center',
        marginVertical: 10,
        fontFamily: 'Lato',
    },
});

export default InfoScreen;

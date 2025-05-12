import React,{useState} from "react";
import { NavigationProp } from "@react-navigation/native";
import { View, Text, TouchableOpacity, Image, StyleSheet, TextInput } from "react-native";
import Icon from 'react-native-vector-icons/MaterialIcons';
import axios from "axios";


const InfoScreen: React.FC<{ navigation: any; route: any }> = ({ navigation, route }) => {
  const { phone } = route.params;   
    const [name, setname] = useState('');
    const [email, setemail] = useState('');
    const [dob, setdob] = useState('');
    // const [validationErrors, setValidationErrors] = useState<{ phone_no?: string; email?: string, name?: string, dob?: string }>({});
    //   const validateInputs = () => {
    //     const errors: { phone?: string; dob?: string, name?: string, email?: string} = {};
    //     if (!name.trim()) errors.name = 'Name is required.';
    //      if (!(email?.trim?.() ?? '')) errors.email = 'Email is required.';
    //     else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)) errors.email = 'Invalid email address.';
    //     if (!dob.trim()) errors.dob = 'Date of Birth is required.';
    //     setValidationErrors(errors);
    //     return Object.keys(errors).length === 0;
    //   };

    //   const handleProfile = async () => {
    //     if (!validateInputs()) return;
    //     try {
    //         const response = await axios.post('http://192.168.10.4:8000/customer/profile/',{
    //             phone_number: phone,
    //             name: name,
    //             email: email,
    //             dob: dob,
    //         })
    //   } catch (error) {
    //       console.error("Error updating profile:", error);
    //   }
    //   };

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
                    value={name}
                    onChangeText={setname}
                />
            </View>
            <View style={styles.inputContainer1}>
            <Icon name="mail" size={22} color="#6B698E" />
                <TextInput
                    placeholder="abc@gmail.com"
                    keyboardType="email-address"
                    placeholderTextColor="#6B698E"
                    value={email}
                    onChangeText={setemail}
                />
            </View>
            <View style={styles.inputContainer1}>
            <Icon name="calendar-month" size={22} color="#6B698E" />
                <TextInput
                    placeholder="DD/MM/YYYY"
                    keyboardType="phone-pad"
                    placeholderTextColor="#6B698E"
                    value={dob}
                    onChangeText={setdob}
                />
            </View>
            <TouchableOpacity style={styles.btn2} onPress={() => navigation.navigate('Address', { phone },{name, email, dob})}>
                <Text style={styles.btntxt}>Verify</Text>
            </TouchableOpacity>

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
        marginTop: -130,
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
        fontSize: 18,
        fontWeight: 700,
        textAlign: 'center',
        marginTop: 13,
        fontFamily: 'Lato',
    },
});

export default InfoScreen;

import React, { useState } from "react";
import { NavigationProp } from "@react-navigation/native";
import { View, Text, TouchableOpacity, Image, StyleSheet, TextInput } from "react-native";
import DropDownPicker from 'react-native-dropdown-picker';
import Icon from 'react-native-vector-icons/MaterialIcons';
import axios from "axios";

const AddressScreen = ({ navigation }: { navigation: NavigationProp<any> }) => {
    const { phone, name, email, dob } = navigation.getState().routes[navigation.getState().index].params as { phone: string; name: string; email: string; dob: string };
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState(null);
    const [items, setItems] = useState([
        { label: "Maharashtra", value: "Maharashtra" },
        { label: "Gujarat", value: "Gujarat" },
        { label: "Punjab", value: "Punjab" }
    ]);

    const [open1, setOpen1] = useState(false);
    const [value1, setValue1] = useState(null);
    const [items1, setItems1] = useState([
        { label: "Mumbai", value: "Mumbai" },
        { label: "Surat", value: "Surat" },
        { label: "Amritsar", value: "Amritsar" }
    ]);

    const [addressLine1, setAddressLine1] = useState('');
    const [addressLine2, setAddressLine2] = useState('');
    const [postalCode, setPostalCode] = useState('');
    const [validationErrors, setValidationErrors] = useState<{ addressLine1?: string; addressLine2?: string; postalCode?: string }>({});
    const validateInputs = () => {
        const errors: { addressLine1?: string; addressLine2?: string; postalCode?: string } = {};
        if (!addressLine1.trim()) errors.addressLine1 = 'Address Line 1 is required.';
        if (!addressLine2.trim()) errors.addressLine2 = 'Address Line 2 is required.';
        if (!postalCode.trim()) errors.postalCode = 'Postal Code is required.';
        setValidationErrors(errors);
        return Object.keys(errors).length === 0;
    };
    const handleAddress = async () => {
        if (!validateInputs()) return;
        try {
            const response = await axios.post('http://192.168.10.4:8000/customer/profile/',{
                phone_number: phone,
                name: name,
                email: email,
                dob: dob,
                address_line1: addressLine1,
                address_line2: addressLine2,
                postal_code: postalCode,
                state: value,
                city: value1,
            })
            if (response.status === 200) {
                console.log('Address updated successfully');
                navigation.navigate('Home');
                navigation.reset({
                    index: 0,
                    routes: [{ name: 'Home' }],
                });
            }
      } catch (error) {
          console.error("Error updating profile:", error);
      }
      };

    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.arrowbtn} onPress={() => navigation.goBack()}>
                <Image source={require('../../assets/images/arrowback.png')} style={styles.arrow} />
            </TouchableOpacity>
            <Text style={styles.phonetxt1}>Home Address</Text>
            <Text style={styles.subtxt}>
                We take your privacy seriously, your information is never shown to other users
            </Text>

            <View>
            <Text style={styles.subtxt1}>
            <Icon name="gps-fixed" size={22} color="#213C67" /> Current Location
            </Text>
            </View>
            <Text style={styles.phonetxt2}>Enter Full Address</Text>

            <View style={styles.dropdownWrapper}>
                <DropDownPicker
                    open={open}
                    value={value}
                    items={items}
                    setOpen={setOpen}
                    setValue={setValue}
                    setItems={setItems}
                    placeholder='Select a State'
                    style={styles.dropdownpicker}
                    dropDownContainerStyle={styles.dropdowncontainer}
                />
            </View>
            
            <View style={styles.dropdownWrapper1}>
                <DropDownPicker
                    open={open1}
                    value={value1}
                    items={items1}
                    setOpen={setOpen1}
                    setValue={setValue1}
                    setItems={setItems1}
                    placeholder='Select a City'
                    style={styles.dropdownpicker}
                    dropDownContainerStyle={styles.dropdowncontainer}
                />
            </View>    

            <TextInput
                placeholder="Address Line 1"
                style={styles.inputContainer}
                keyboardType="default"
                value={addressLine1}
                onChangeText={setAddressLine1}
                placeholderTextColor="#6B698E"
            />
            {validationErrors.addressLine1 && <Text style={{ color: 'red', textAlign: "center" }}>{validationErrors.addressLine1}</Text>}
            <View style={styles.inputContainer}>
            <Icon name="location-pin" size={22} color="#6B698E" />   
            <TextInput
                placeholder="Address Line 2"
                value={addressLine2}
                onChangeText={setAddressLine2}
                keyboardType="default"
                placeholderTextColor="#6B698E"
            />
            </View>
            <View style={styles.inputContainer}>
            <Icon name="location-pin" size={22} color="#6B698E" />
             <TextInput
                placeholder="Postal Code"
                value={postalCode}
                onChangeText={setPostalCode}
                keyboardType="phone-pad"
                maxLength={6}   
                placeholderTextColor="#6B698E"
            />
            {validationErrors.addressLine2 && <Text style={{ color: 'red', textAlign: "center" }}>{validationErrors.addressLine2}</Text>}
            </View>
            <TouchableOpacity style={styles.btn2} onPress={handleAddress}>
                            <Text style={styles.btntxt}>Next</Text>
                        </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        paddingTop: 30,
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
        fontSize: 24,
        fontWeight: "700",
        left: 40,
        color: "#213C67",
        marginTop: 10,
    },
    phonetxt2: {
        fontSize: 20,
        fontWeight: "500",
        left: 40,
        color: "#213C67",
        marginTop: 20,
    },
    subtxt: {
        marginVertical: 10,
        color: "#213C67",
        marginHorizontal: 40,
        fontSize: 16,
        fontWeight: "400",
    },
    subtxt1: {
        color: "#213C67",
        marginHorizontal: 30,
        fontSize: 16,
        fontWeight: "400",
        flexDirection: "row",
        alignItems: "center",
    },
    icon1: {
        width: 24,
        height: 24,
        marginRight: 10,
        resizeMode: 'contain',
    },
    dropdownWrapper: {
        zIndex: 3000,
        marginTop: 20,
    },
    dropdownWrapper1: {
        zIndex: 2000,
        marginTop: 20,
    },
    dropdownpicker: {
        width: 320,
        height: 56,
        backgroundColor: "#FFFFFF",
        borderWidth: 0.5,
        // elevation: 3,
        borderColor: "#A5A5A5",
        marginHorizontal: 40,
    },
    dropdowncontainer: {
        width: 320,
        elevation: 10,
        borderWidth: 0,
        marginHorizontal: 40,
        zIndex: 1000,
        color: "#A5A5A5",
    },
    textInput: {
        width: 320,
        height: 50,
        backgroundColor: "#F5F5F5",
        borderRadius: 8,
        paddingHorizontal: 10,
        marginHorizontal: 40,
        marginTop: 20,
        borderColor: "#ccc",
        borderWidth: 1,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 12,
        paddingHorizontal: 20,
        width: 320,
        height: 56,
        backgroundColor: '#fff',
        marginHorizontal: 40,
        marginTop: 20,
    },
    btn2: {
        width: 320,
        height: 48,
        backgroundColor: "#213C67",
        borderRadius: 10,
        marginVertical: 120,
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

export default AddressScreen;

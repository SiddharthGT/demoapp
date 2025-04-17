import React from "react";
import {
    View, Text, TouchableOpacity, Image, StyleSheet, ImageBackground
} from "react-native";
import { NavigationProp } from "@react-navigation/native";

const HomeScreen = ({ navigation }: { navigation: NavigationProp<any> }) => {
    return (
        <View style={styles.container}>


            <View style={styles.topT}>
                <Text style={styles.Hitext}>Hii, Ankush Vyas</Text>
                <TouchableOpacity onPress={() => console.log("Notification Clicked!")}>
                    <Image source={require('../../assets/images/notify.png')} style={styles.notifyIcon} />
                </TouchableOpacity>
            </View>


            <Image source={require('../../assets/images/Banner.png')} style={styles.banner} />

            <View style={styles.wholebox}>
                <ImageBackground source={require('../../assets/images/Rectangle2.png')} style={styles.rectangle2}>
                    <Image source={require('../../assets/images/calc.png')} style={styles.boximg} />
                    <Text style={styles.boxText}>EMI Calculator</Text>
                </ImageBackground>
                <ImageBackground source={require('../../assets/images/Rectangle2.png')} style={styles.rectangle2}>
                    <Image source={require('../../assets/images/loan.png')} style={styles.boximg} />
                    <Text style={styles.boxText}>Running Loan</Text>
                </ImageBackground>
            </View>


            <View style={styles.wholebox1}>
                <ImageBackground source={require('../../assets/images/Rectangle3.png')} style={styles.rectangle3}>


                    <Text style={styles.boxtxt2}>Personal Loan</Text>


                    <View style={styles.amountContainer}>
                        <Image source={require('../../assets/images/money.png')} style={styles.boximg1} />

                        <View style={styles.moneyTextContainer}>




                            <View style={styles.amountRow}>
                                <Image source={require('../../assets/images/ruppee.png')} style={styles.boximg2} />
                                <Text style={styles.money}>5,00,000</Text>
                            </View>
                            <Text style={styles.duration}>48 months</Text>
                        </View>
                    </View>


                    <TouchableOpacity style={styles.boxbtn}>
                        <Text style={styles.applyText}>Apply</Text>
                    </TouchableOpacity>

                </ImageBackground>
            </View>
            <View style={styles.wholebox1}>
                <ImageBackground source={require('../../assets/images/Rectangle3.png')} style={styles.rectangle3}>


                    <Text style={styles.boxtxt2}>Business Loan</Text>


                    <View style={styles.amountContainer}>
                        <Image source={require('../../assets/images/money.png')} style={styles.boximg1} />

                        <View style={styles.moneyTextContainer}>




                            <View style={styles.amountRow}>
                                <Image source={require('../../assets/images/ruppee.png')} style={styles.boximg2} />
                                <Text style={styles.money}>5,00,000</Text>
                            </View>
                            <Text style={styles.duration}>48 months</Text>
                        </View>
                    </View>


                    <TouchableOpacity style={styles.boxbtn}>
                        <Text style={styles.applyText}>Apply</Text>
                    </TouchableOpacity>

                </ImageBackground>
            </View><View style={styles.wholebox1}>
                <ImageBackground source={require('../../assets/images/Rectangle3.png')} style={styles.rectangle3}>


                    <Text style={styles.boxtxt2}>STP Loan</Text>


                    <View style={styles.amountContainer}>
                        <Image source={require('../../assets/images/money.png')} style={styles.boximg1} />

                        <View style={styles.moneyTextContainer}>




                            <View style={styles.amountRow}>
                                <Image source={require('../../assets/images/ruppee.png')} style={styles.boximg2} />
                                <Text style={styles.money}>5,00,000</Text>
                            </View>
                            <Text style={styles.duration}>48 months</Text>
                        </View>
                    </View>


                    <TouchableOpacity style={styles.boxbtn}>
                        <Text style={styles.applyText}>Apply</Text>
                    </TouchableOpacity>

                </ImageBackground>
            </View>


        </View>
    );
};




const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        paddingTop: 10,
    },

    /* Header Styles */
    topT: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 20,
        paddingTop: 50,
        backgroundColor: "#fff",
    },

    Hitext: {
        fontSize: 24,
        fontWeight: "700",
        color: "#213C67",
    },

    notifyIcon: {
        width: 30,
        height: 30,
        resizeMode: "contain",
    },

    /* Banner */
    banner: {
        width: 360,
        height: 141,
        resizeMode: "contain",
        marginHorizontal: 20,
        marginTop: 20,
    },

    wholebox: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: 300,
        marginHorizontal: 30,
        gap: 20,
        marginTop: 20,
        alignContent: "center",
    },

    rectangle2: {
        width: 165,
        height: 86,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 5,
        overflow: "hidden",
    },

    boximg: {
        width: 34,
        height: 34,
        resizeMode: "contain",
    },

    boxText: {
        color: "#ffffff",
        fontSize: 14,
        fontWeight: "700",
        marginTop: 10,
    },

    wholebox1: {
        alignItems: "center",
        justifyContent: "center",
        marginTop: 20,
    },

    rectangle3: {
        width: 360,
        height: 85,
        borderRadius: 12,
        marginHorizontal: 20,
        padding: 10,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "#F0F0F0",
    },

    boxtxt2: {
        fontWeight: "700",
        fontSize: 14,
        position: "absolute",
        top: 10,
        left: 20,
    },

    amountContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginLeft: 20,
    },

    moneyTextContainer: {
        flexDirection: "column",
        marginLeft: -10,
        marginTop: 10,
        alignItems: "center",
    },

    amountRow: {
        flexDirection: "row",
        alignItems: "baseline",
    },

    boximg1: {
        width: 26,
        height: 24,
        marginRight: 8,
    },

    boximg2: {
        width: 12,
        height: 14,
        marginRight: 5,
    },

    money: {
        fontSize: 18,
        fontWeight: "600",
        color: "#1A1A1A",
    },

    duration: {
        fontSize: 12,
        color: "#666",
        marginBottom: -2,
    },

    boxbtn: {
        backgroundColor: "#1D3A70",
        borderRadius: 10,
        paddingVertical: 8,
        paddingHorizontal: 16,
        position: "absolute",
        right: 20,
        top: "50%",
        transform: [{ translateY: -15 }],
    },

    applyText: {
        color: "#FFFFFF",
        fontSize: 14,
        fontWeight: "600",
    },
});

export default HomeScreen;

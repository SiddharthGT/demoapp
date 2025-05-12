import React from "react";
import { View, Text, TouchableOpacity, Image, StyleSheet, ImageBackground, ScrollView } from "react-native";
import { NavigationProp, DrawerActions } from "@react-navigation/native";
import Icon from 'react-native-vector-icons/MaterialIcons';
import DrawerNavigator from "../navigation/DrawerNavigator";
import { useNavigation } from '@react-navigation/native';

const HomeScreen = () => {
  const navigation = useNavigation<NavigationProp<any>>();

  const openDrawer = () => {
    const parent = navigation.getParent(); // this gets the Drawer navigator
    parent?.dispatch(DrawerActions.openDrawer()); // dispatch openDrawer action
  };
  return (
    <View style={styles.container}>
      {/* Header Section */}
      <View style={styles.topT}>
      <TouchableOpacity onPress={openDrawer}>

          <Icon name="menu" size={26} color="black" />
        </TouchableOpacity>
        <Text style={styles.Hitext}>Hii, Ankush Vyas</Text>
        <TouchableOpacity>
          <Icon name="notifications-active" size={26} color="black" />
        </TouchableOpacity>
      </View>

      {/* Scrollable Content */}
      <ScrollView>
        <Image source={require('../../assets/images/Banner.png')} style={styles.banner} />

        {/* EMI Calculator & Running Loan */}
        <View style={styles.wholebox}>
          {["EMI Calculator", "Running Loan"].map((item, index) => (
            <ImageBackground
              key={index}
              source={require('../../assets/images/Rectangle2.png')}
              style={styles.rectangle2}
            >
              <Image
                source={item === "EMI Calculator" ? require('../../assets/images/calc.png') : require('../../assets/images/loan.png')}
                style={styles.boximg}
              />
              <Text style={styles.boxText}>{item}</Text>
            </ImageBackground>
          ))}
        </View>

        {/* Loan Details Sections */}
        {["Personal Loan", "Business Loan", "STP Loan"].map((loanType, index) => (
          <View style={styles.wholebox1} key={index}>
            <View style={styles.rectangle3}>
              <Text style={styles.boxtxt2}>{loanType}</Text>
              <View style={styles.amountContainer}>
                <Image source={require('../../assets/images/money.png')} style={styles.boximg1} />
                <View style={styles.moneyTextContainer}>
                  <View style={styles.amountRow}>
                  <Icon name="currency-rupee" size={14} color="#1A1A1A" />
                    <Text style={styles.money}>5,00,000</Text>
                  </View>
                  <Text style={styles.duration}>48 months</Text>
                </View>
              </View>
              <TouchableOpacity style={styles.boxbtn}>
                <Text style={styles.applyText}>Apply</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  /* Header Styles */
  topT: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 10,
    backgroundColor: "#fff",
  },

  Hitext: {
    fontSize: 22,
    fontWeight: "700",
    color: "#213C67",
    marginRight:100
  },

  notifyIcon: {
    width: 30,
    height: 30,
    resizeMode: "contain",
  },

  /* Banner */
  banner: {
    width: 350,
    height: 141,
    resizeMode: "contain",
    marginHorizontal: 20,
    marginTop: 20,
  },

  /* EMI Calculator & Running Loan Section */
  wholebox: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: 300,
    marginHorizontal: 25,
    gap: 10,
    marginTop: 20,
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

  /* Loan Details Section */
  wholebox1: {
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 10,
  },

  rectangle3: {
    width: 350,
    height: 80,
    borderRadius: 12,
    marginHorizontal: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF40",
    borderColor: "#979797",
    borderWidth: 0.5,
  },

  boxtxt2: {
    fontWeight: "700",
    fontSize: 14,
    position: "absolute",
    top: 10,
    left: 15,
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

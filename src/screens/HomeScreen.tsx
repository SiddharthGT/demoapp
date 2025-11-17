import React, { useState,useEffect, use } from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import Swiper from "react-native-deck-swiper";
import { addToAccepted,addToRejected } from "../Config/auth";
import { NavigationProp } from "@react-navigation/native";
import axios from "axios";


interface User {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
  image: string;
  address?: {
    city: string;
    country: string;
  };
}

const HomeScreen = ({navigation}: {navigation: NavigationProp<any>}) => {
  const [index, setIndex] = useState(0);
  const [userdata, setUserdata] = useState<User[]>([]);

  const fetchUserdata = async () => {
    try {
      const response = await axios.get("https://dummyjson.com/users");

      if (response.status === 200) {
        setUserdata(response.data.users);
        console.log("User data fetched successfully:", response.data.users);
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };

  useEffect(() => {
    fetchUserdata();
  }, []);

  // const handleAccept = (cardIndex:any) => {
  //   const user = userdata[cardIndex];
  //   console.log("Accepted:", user.firstName);
  // };

  // const handleReject = (cardIndex:any) => {
  //   const user = userdata[cardIndex];
  //   console.log("Rejected:", user.firstName);
  // };

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.greet}>Hi, User</Text>
      </View>

      <View style={{ alignItems: "center", marginBottom: 0 , padding:10, backgroundColor:"#c56edb", marginHorizontal:20, borderRadius:8}}>
        <Text style={{ fontSize: 18, fontWeight: "600", color: "#FFFF", textAlign: "center" }}>Here are some Perfect matches for You</Text>
      </View>
      <View style={styles.swipeContainer}>
        <Swiper
          cards={userdata}
          cardIndex={index}
          onSwipedRight={(cardIndex) => addToAccepted(userdata[cardIndex])}
          onSwipedLeft={(cardIndex) => addToRejected(userdata[cardIndex])}
          stackSize={3}
          stackSeparation={15}
          backgroundColor="transparent"
          verticalSwipe={false}
          renderCard={(item) =>
            item ? (
              <View style={styles.card}>
                <Image source={{ uri: item.image }} style={styles.image} />

                <View style={styles.infoBox}>
                  <Text style={styles.name}>
                    {item.firstName} {item.lastName}
                  </Text>
                  <Text style={styles.city}>{item.address?.city}</Text>
                </View>
              </View>
            ) : null
          }
        />
        <View style={styles.footer}>
          <Text style={styles.footerText}>Swipe right to accept, left to reject</Text>
        </View>
      </View>
      <View style={{ flexDirection: "row", justifyContent: "space-around", marginBottom: 30, zIndex: 10, elevation: 10 }}>

          <TouchableOpacity style={styles.accepted} onPress={() => {
             console.log("Button pressed");
            navigation.navigate('Accepted')}}  >
            <Text style={{fontSize:18, color:"#213C67", fontWeight:"600"}}>Accepted</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.rejected} onPress={() => navigation.navigate('Rejected')} >
            <Text style={{fontSize:18, color:"#213C67", fontWeight:"600"}}>Rejected</Text>
          </TouchableOpacity>
      </View>
    </View>
  );
};


export default HomeScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },

  header: {
    height: 60,
    justifyContent: "center",
    paddingHorizontal: 20,
  },

  greet: {
    fontSize: 22,
    fontWeight: "700",
    color: "#213C67",
  },

  swipeContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    marginHorizontal: 20,
  },

  card: {
    width: 320,
    height: 460,
    // backgroundColor: "#FFF",
    // borderRadius: 20,
    // overflow: "hidden",
    // elevation: 1,
  },

  image: {
    width: "100%",
    height: 370,
  },

  infoBox: {
    padding: 15,
    alignItems: "flex-start",
  },

  name: {
    fontSize: 22,
    fontWeight: "700",
  },
  sub: {
    fontSize: 16,
    color: "#555",
    marginTop: 5,
  },
  city: {
    fontSize: 16,
    color: "#213C67",
    marginTop: 5,
  },
  footer: {
    position: "absolute",
    bottom: 30,
  },
  footerText: {
    fontSize: 16,
    color: "#888",
  },
  accepted:{
    width: 120,
    height: 40,
    borderWidth: 1,
    borderColor: "#213C67",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  rejected:{
    width: 120,
    height: 40,
    borderWidth: 1,
    borderColor: "#213C67",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  }
});

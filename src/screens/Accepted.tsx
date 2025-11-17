import { View, Text, FlatList, Image } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";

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

const AcceptedUsersScreen = () => {
  const [accepted, setAccepted] = useState<User[]>([]);

  const loadAccepted = async () => {
    const data = await AsyncStorage.getItem("accepted");
    setAccepted(data ? JSON.parse(data) : []);
  };

  useFocusEffect(
    useCallback(() => {
      loadAccepted();
    }, [])
  );

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: "700", marginBottom: 15 }}>
        Accepted Users 
      </Text>

      <FlatList
        data={accepted}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View
            style={{
              flexDirection: "row",
              marginBottom: 15,
              backgroundColor: "#fff",
              padding: 12,
              borderRadius: 10,
              elevation: 3,
            }}
          >
            <Image
              source={{ uri: item.image }}
              style={{ width: 60, height: 60, borderRadius: 50, marginRight: 12 }}
            />
            <View>
              <Text style={{ fontSize: 18, fontWeight: "600" }}>
                {item.firstName} {item.lastName}
              </Text>
              <Text style={{ color: "#555" }}>{item.address?.city}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
};

export default AcceptedUsersScreen;

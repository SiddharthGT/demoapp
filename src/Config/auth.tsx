import AsyncStorage from '@react-native-async-storage/async-storage';

const addToAccepted = async (user: any) => {
  const list = JSON.parse((await AsyncStorage.getItem("accepted")) ?? "[]");
  list.push(user);
  await AsyncStorage.setItem("accepted", JSON.stringify(list));
};

const addToRejected = async (user: any) => {
  const list = JSON.parse((await AsyncStorage.getItem("rejected")) ?? "[]");
  list.push(user);
  await AsyncStorage.setItem("rejected", JSON.stringify(list));
};
export { addToAccepted, addToRejected };
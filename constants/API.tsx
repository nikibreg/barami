import { AsyncStorage } from "react-native";

export const isTrue = (value: "1" | "0") => value === "1";
export const userInfo = async () => await AsyncStorage.getItem("userInfo")  
export const token = async () => {
    let user = await userInfo();
    return user ? JSON.parse(user).TOKEN : null
};

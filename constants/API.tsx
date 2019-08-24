import { AsyncStorage } from "react-native";
import Package from "../types/Package";

export const isTrue = (value: "1" | "0") => value === "1";
export const userInfo = async () => await AsyncStorage.getItem("userInfo")  
export const token = async () => {
    let user = await userInfo();
    return user ? JSON.parse(user).TOKEN : null
};
export const hasNegativeBalance = (pkg:Package) => {
    return +pkg.tracking_balance < 0;
}
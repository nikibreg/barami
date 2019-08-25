import { AsyncStorage } from "react-native";
import Package from "../types/Package";
import User from "../types/User";

export const isTrue = (value: "1" | "0") => value === "1";
export const userInfo = async (): Promise<string> => await AsyncStorage.getItem("userInfo")
export const token = async () => {
    let user: User;
    let USERINFO = await userInfo();
    if (USERINFO) {
        user = JSON.parse(USERINFO);
    }
    return typeof user === 'object' ? user.TOKEN : null
};
export const hasNegativeBalance = (pkg: Package) => {
    return +pkg.tracking_balance < 0;
}
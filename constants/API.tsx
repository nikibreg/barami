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

export class BalanceRows {
    GEL = { icon: '₾', amount: 0, label: 'Georgian Lari' }
    USD = { icon: '$', amount: 0, label: 'US Dollar' }
    BCOIN = { icon: 'B', amount: 0, label: 'B Coin' }
    OCEAN = { icon: 'OC', amount: 0, label: 'OCEAN Coin' }
}
import { AsyncStorage } from "react-native";
import Package from "../types/Package";
import User from "../types/User";
import NavigationService from "./NavigationService";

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

export const rateKeys = {
    GEL: "RATE_GEL",
    USD: "RATE_USD",
    BCOIN: "RATE_BCOIN",
    OCEAN: "RATE_OCEAN",
}

export const getPackages = async () => {
    const endpoint = "https://baramiwarehouse.com/UserApiController/packages";
    const body = new FormData();
    const TOKEN = await token();
    body.append("TOKEN", TOKEN);
    let r: Package[] = await fetch(endpoint, {
        body,
        method: "post"
    })
        .then(r => r.json())
        .then(json => isTrue(json.error) ? [] : json.PACKAGES)
    return r
}


export const logout = () => {
    AsyncStorage.removeItem('userInfo', () => {
        NavigationService.resetNavigate('Auth')
    })
}

export const getOrderById = async (ID) => {
    const endpoint = "https://baramiwarehouse.com/UserApiController/orderdetails";
    const body = new FormData();
    const TOKEN = await token();
    body.append("TOKEN", TOKEN);
    body.append("ID", ID)

    const r = await fetch(endpoint, {
        body,
        method: 'post'
    })
        .then(r => r.json())
        .then(json => isTrue(json.error) ? null : json.ORDER[0])
    return r
}

export const pickupRequest = async (ID) => {
    const endpoint = "https://baramiwarehouse.com/UserApiController/pickedup";
    const body = new FormData();
    const TOKEN = await token();
    body.append("TOKEN", TOKEN);
    body.append("ID", ID)

    const r = await fetch(endpoint, {
        body,
        method: 'post'
    })
        .then(r => r.json())

    return r
}

export const doneRequest = async (ID) => {
    const endpoint = "https://baramiwarehouse.com/UserApiController/done";
    const body = new FormData();
    const TOKEN = await token();
    body.append("TOKEN", TOKEN);
    body.append("ID", ID)

    const r = await fetch(endpoint, {
        body,
        method: 'post'
    })
        .then(r => r.json())

    return r
}

export const getOffers = async () => {
    const endpoint = 'https://baramiwarehouse.com/UserApiController/offerlist';
    const body = new FormData();
    const TOKEN = await token()
    body.append('TOKEN', TOKEN);
    return fetch(endpoint, {
        method: 'post',
        body
    })
        .then(r => r.json())
}

export const getRates = async (pkg) => {
    const endpoint = 'https://baramiwarehouse.com/UserApiController/getRates';
    const TOKEN = await token()
    const { ID } = pkg
    const body = new FormData();
    body.append('TOKEN', TOKEN)
    body.append('ID', ID)
    return fetch(endpoint, {
        method: 'POST',
        body
    })
        .then(r => r.json())
}

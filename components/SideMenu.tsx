import React, { useState } from "react";
import { AsyncStorage, StyleSheet, Text, View } from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import { NavigationActions } from 'react-navigation';
import Colors from "../constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import { token } from "../constants/API";

interface balances {
    "ADDR2": string;
    "BCOIN": string;
    "FULL_NAME": string;
    "GEL": string;
    "LAST_NAME": string;
    "NAME": string;
    "OCEAN": string;
    "PIN": string;
    "USD": string;
}

const getBalances = async () => {
    const endpoint = "https://baramiwarehouse.com/UserApiController/balances";
    const body = new FormData();
    const TOKEN = await token()
    body.append("TOKEN", TOKEN);
    let r: balances = await fetch(endpoint, {
        body,
        method: "post"
    })
        .then(r => r.json())

    for (let key in balanceRows) {
        balanceRows[key].amount = r[key];
    }
}
let balanceRows = {
    "GEL": { icon: "₾", amount: 0 },
    "BCOIN": { icon: "BTC", amount: 0 },
    "OCEAN": { icon: "OC", amount: 0 },
    "USD": { icon: "$", amount: 0 }
}
getBalances()
const renderBalances = () => {
    return Object.keys(balanceRows).map((key, i) => {
        const row = balanceRows[key]
        return (
            <View key={i} style={styles.currencyContainer}>
                <Text style={styles.currencyIcon}>
                    {row.icon}
                </Text>
                <Text style={styles.currencyAmount}>
                    {row.amount}
                </Text>
            </View>
        )
    })
}


export default function SideMenu(props) {
    const [userInfo, setUserinfo] = useState()
    AsyncStorage.getItem("userInfo")
        .then(userInfo => {
            if (userInfo) {
                setUserinfo(JSON.parse(userInfo))
            }
        })

    const navigate = (routeName: string) => {
        const navigationAction = NavigationActions.navigate({
            routeName
        })
        props.navigation.dispatch(navigationAction)
    }
    const logout = () => {
        AsyncStorage.removeItem("userInfo", () => {
            navigate("Auth")
        })
    }
    const menuItems = [
        {
            label: "გზავნილები",
            action: () => { props.navigation.navigate("PackagesStack") },
            icon: "ios-airplane"
        },
        {
            label: "რუკა",
            action: () => { props.navigation.navigate("MapStack") },
            icon: "ios-map"
        },
        {
            label: "გასვლა",
            action: () => { logout() },
            icon: "ios-exit"
        }
    ]
    return (
        <View>
            <View
                style={styles.cover}
            >
                <Text style={styles.coverName}>
                    {userInfo && userInfo.NAME}
                </Text>
                <Text style={styles.coverEmail}>
                    {userInfo && userInfo.EMAIL}
                </Text>
            </View>
            {
                renderBalances()
            }
            <View style={styles.buttons}>
                {
                    menuItems.map((menuItem, i) => {
                        return (
                            <TouchableOpacity
                                key={i}
                                style={styles.button}
                                onPress={() => menuItem.action()}>
                                <Text style={styles.buttonText}>
                                    {menuItem.label}
                                </Text>
                                <Ionicons name={menuItem.icon} style={styles.buttonIcon} />
                            </TouchableOpacity>
                        )
                    })
                }

            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    SideMenuContainer: {
        flex: 1
    },
    cover: {
        backgroundColor: Colors.tintColor,
        height: 140,
        alignItems: 'center',
        justifyContent: 'center',
    },
    coverName: { color: 'white', fontSize: 30 },
    coverEmail: {
        color: 'white',
        fontSize: 10
    },
    button: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: 20,
        flexDirection: "row",
        elevation: 1
    },
    buttonText: {
        textAlign: "center",
    },
    buttonIcon: {
        fontSize: 20,
        marginLeft: "auto"
    },
    buttons: {
        width: "100%"
    },
    currencyContainer: {
        display: "flex",
        padding: 10,
        alignItems: "center",
        flexDirection: "row"
    },
    currencyAmount: {
        fontSize: 20,
        fontWeight: "bold",
        marginLeft: "auto",
        color: "gray"
    },
    currencyIcon: {
        fontSize: 20,
        fontWeight: "bold",
        backgroundColor: Colors.tintColor,
        height: 40,
        width: 40,
        color: "white",
        textAlign: "center",
        textAlignVertical: "center"
    }
})
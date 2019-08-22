import React, { useState } from "react";
import { AsyncStorage, StyleSheet, Text, View } from "react-native";
import { DrawerItems, NavigationActions } from 'react-navigation';
import { TouchableOpacity } from "react-native-gesture-handler";
import Colors from "../constants/Colors";

const getBalances = async () => {
    const endpoint = "https://baramiwarehouse.com/UserApiController/balances";

    const TOKEN = await AsyncStorage.getItem("userToken");
    const body = {
        TOKEN
    }
    let r = await (fetch(endpoint, {
        body: JSON.stringify(body),
        method: "post"
    }))
    r = JSON.parse(await r.text())
    console.log('r:', r)
}
getBalances()
const balances = [
    {currency: "₾", amount: 5},
    {currency: "BTC", amount: 40.96},
    {currency: "$", amount: 0.05},
    {currency: "OC", amount: 90}
]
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
        AsyncStorage.removeItem("userToken", () => {
            navigate("Auth")
        })
    }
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
                balances.map((balance, i)=>(
                    <View key={i} style={styles.currencyContainer}>
                        <Text style={styles.currencyIcon}>
                            {balance.currency}
                            </Text>
                        <Text style={styles.currencyAmount}>
                            {balance.amount}
                            </Text>
                    </View>

                ))
            }
            <View style={styles.buttons}>
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => logout()}>
                    <Text style={styles.buttonText}>
                        გასვლა
                        </Text>
                </TouchableOpacity>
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
        width: "100%",
        padding: 10,
        alignSelf: "flex-end"
    },
    buttonText: {
        textAlign: "center",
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
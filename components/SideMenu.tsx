import React, { useState } from "react";
import { AsyncStorage, StyleSheet, Text, View } from "react-native";
import { DrawerItems, NavigationActions } from 'react-navigation';
import { TouchableOpacity } from "react-native-gesture-handler";
import Colors from "../constants/Colors";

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
        padding: 10
    },
    buttonText: {
        textAlign: "center",
    },
    buttons: {
        width: "100%"
    }
})
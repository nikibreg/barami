import React, { useState } from 'react';
import { AsyncStorage, StyleSheet, Text, View } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { NavigationActions } from 'react-navigation';
import Colors from '../constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { token } from '../constants/API';
import balances from '../types/Balances';

const getBalances = async () => {
    const endpoint = 'https://baramiwarehouse.com/UserApiController/balances';
    const body = new FormData();
    const TOKEN = await token()
    body.append('TOKEN', TOKEN);
    let r: balances = await fetch(endpoint, {
        body,
        method: 'post'
    })
        .then(r => r.json())

    for (let key in balanceRows) {
        balanceRows[key].amount = r[key];
    }
}
let balanceRows = {
    'GEL': { icon: '₾', amount: 0 },
    'USD': { icon: '$', amount: 0 },
    'BCOIN': { icon: 'B', amount: 0 },
    'OCEAN': { icon: 'OC', amount: 0 },
}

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
    getBalances()
    AsyncStorage.getItem('userInfo')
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
        AsyncStorage.removeItem('userInfo', () => {
            navigate('Auth')
        })
    }
    const menuItems = [
        {
            label: 'გზავნილები',
            action: () => { props.navigation.navigate('PackageListScreen') },
            icon: 'ios-airplane'
        },
        {
            label: 'შეკვეთები',
            action: () => { props.navigation.navigate('PackageListScreen') },
            icon: 'ios-card'
        },
        {
            label: 'რუკა',
            action: () => { props.navigation.navigate('AllLocationsScreen') },
            icon: 'ios-map'
        },
        {
            label: 'გასვლა',
            action: () => { logout() },
            icon: 'ios-exit'
        }
    ]
    return (
        <View>
            <View
                style={styles.cover}
            >
                <View style={styles.coverTextsContainer}>
                    <Text style={styles.coverName}>
                        {userInfo && userInfo.NAME}
                    </Text>
                    <Text style={styles.coverEmail}>
                        {userInfo && userInfo.EMAIL}
                    </Text>
                </View>
                <View style={styles.balancesContainer}>
                    {
                        renderBalances()
                    }
                </View>
            </View>

            <View style={styles.buttons}>
                {
                    menuItems.map((menuItem, i) => {
                        return (
                            <TouchableOpacity
                                key={i}
                                style={styles.button}
                                onPress={() => menuItem.action()}>
                                <Ionicons name={menuItem.icon} style={styles.buttonIcon} />
                                <Text style={styles.buttonText}>
                                    {menuItem.label}
                                </Text>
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
        height: 160,
    },
    coverTextsContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    balancesContainer: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        alignItems: 'center'
    },
    coverName: { color: 'white', fontSize: 30 },
    coverEmail: {
        color: 'white',
        fontSize: 10
    },
    button: {
        display: 'flex',
        alignItems: 'center',
        paddingHorizontal: 40,
        paddingVertical: 20,
        flexDirection: 'row',
        elevation: 1
    },
    buttonText: {
        textAlign: 'center',
        // fontWeight: 'bold',
        fontSize: 15,
        fontFamily:'geocaps'
    },
    buttonIcon: {
        color: Colors.tintColor,
        marginRight: 10,
        fontSize: 30,
    },
    buttons: {
        width: '100%'
    },
    currencyContainer: {
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent:'center'
    },
    currencyAmount: {
        fontSize: 12,
        fontWeight: 'bold',
        color: 'white'
    },
    currencyIcon: {
        fontSize: 12,
        marginRight: 2,
        fontWeight: 'bold',
        color: 'white',
        textAlign: 'center',
        textAlignVertical: 'center'
    }
})
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { AsyncStorage, StyleSheet, Text, View } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { NavigationActions } from 'react-navigation';
import { token, BalanceRows } from '../constants/API';
import Colors from '../constants/Colors';
import balances from '../types/Balances';
const getBalances = async () => {
    const endpoint = 'https://baramiwarehouse.com/UserApiController/balances';
    const body = new FormData();
    const TOKEN = await token()
    body.append('TOKEN', TOKEN);
    let r: BalanceRows = await fetch(endpoint, {
        body,
        method: 'post'
    })
        .then(r => r.json())

    for (let key in balanceRows) {
        balanceRows[key].amount = r[key];
    }
    return r
}
let balanceRows = new BalanceRows();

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


export default class SideMenu extends React.Component {
    setUserinfo(userInfo) {
        this.setState({ userInfo })
    }
    constructor(props) {
        super(props);
        this.state = {
            userInfo: null
        }
        AsyncStorage.getItem('userInfo')
            .then(userInfo => {
                if (userInfo) {
                    this.setUserinfo(JSON.parse(userInfo))
                }
            })
    }

    componentWillMount() {
        getBalances()
        .then(balances=>{
            AsyncStorage.setItem('balances', JSON.stringify(balances))
        })
    }


    navigate(routeName: string) {
        const navigationAction = NavigationActions.navigate({
            routeName
        })
        this.props.navigation.dispatch(navigationAction)
    }
    logout() {
        AsyncStorage.removeItem('userInfo', () => {
            this.navigate('Auth')
        })
    }
    menuItems = [
        {
            label: 'Parcels',
            action: () => { this.props.navigation.navigate('PackageListScreen') },
            icon: 'ios-airplane'
        },
        {
            label: 'Transactions',
            action: () => { this.props.navigation.navigate('OrderListScreen') },
            icon: 'ios-card'
        },
        {
            label: 'Map',
            action: () => { this.props.navigation.navigate('AllLocationsScreen') },
            icon: 'ios-map'
        },
        {
            label: 'Logout',
            action: () => { this.logout() },
            icon: 'ios-exit'
        }
    ]
    render() {

        return (
            <View>
                <View
                    style={styles.cover}
                >
                    <View style={styles.coverTextsContainer}>
                        <Text style={styles.coverName}>
                            {this.state.userInfo && this.state.userInfo.NAME}
                        </Text>
                        <Text style={styles.coverEmail}>
                            {this.state.userInfo && this.state.userInfo.EMAIL}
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
                        this.menuItems.map((menuItem, i) => {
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
        fontFamily: 'lowercase',
        textTransform: 'uppercase'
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
        justifyContent: 'center'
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
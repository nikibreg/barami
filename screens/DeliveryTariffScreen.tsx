import React, { useState } from 'react';
import { AsyncStorage, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { BalanceRows, rateKeys } from "../constants/API";
import Layout from '../constants/Layout';
import Colors from '../constants/Colors';
import Package from '../types/Package';
import { Ionicons } from '@expo/vector-icons';
import { TextInput } from 'react-native-gesture-handler';
import StyledModal from '../components/StyledModal';

export default function DeliveryTariffScreen(props) {
    const [balances, setBalances] = useState();
    const [note, setNote] = useState('')
    const [modalOn, toggleModal] = useState()
    const ADDR: string = props.navigation.getParam('ADDR')
    const rates = props.navigation.getParam('rates');
    if (!balances) {
        AsyncStorage.getItem('balances')
            .then(r => {
                r = JSON.parse(r)
                let balanceRows = new BalanceRows()
                for (let key in balanceRows) {
                    balanceRows[key].amount = r[key];
                }
                setBalances(balanceRows)
            })
    }

    const isEnough = (key) => {
        const balance = +balances[key].amount
        const rate = +rates[rateKeys[key]]
        return true
        return balance >= rate
    }

    const buy = async (balance, key) => {
        const body = props.navigation.getParam('body')
        body.append('NOTE', note)
        body.append('BALANCE', key)
        const endpoint = 'https://baramiwarehouse.com/UserApiController/order';
        return fetch(endpoint, {
            method: "POST",
            body
        })
            .then(async (r) => {
                toggleModal(true)
            })
    }

    const renderModal = () => {
        return (
            modalOn
            ?
            <StyledModal  
                modalType='success'
                text={'Order successfully placed'}
                cancel={()=>props.navigation.navigate("PackageListScreen")}
                ok={()=>props.navigation.navigate("PackageListScreen")}
            />
            : 
            null
        )
    }

    const renderButtons = () => {
        return (
            <View style={styles.buttonsView}>
                {
                    Object.keys(balances)
                    .filter(key => key != 'OCEAN')
                    .map((key, i) => {
                        const balance = balances[key]
                        return (
                            <TouchableOpacity
                                key={i}
                                onPress={() => buy(balance, key)}
                                disabled={!isEnough(key)}
                                style={[styles.paymentMethodButton,
                                !isEnough(key)
                                && styles.disabledButton]}>
                                <View style={styles.left}>
                                    <Text style={styles.paymentMethodIcon}>
                                        {balance.icon}
                                    </Text>
                                    <Text style={styles.paymentMethodLabel}>
                                        {balance.label}
                                        {
                                            !isEnough(key) ? ' (insufficient funds)' : null
                                        }
                                    </Text>
                                </View>
                                <View style={styles.right}>
                                    <Text style={[styles.paymentMethodAmount,
                                    isEnough(key) ? styles.green : styles.red]}>
                                        {balance.amount}
                                    </Text>
                                </View>
                            </TouchableOpacity>
                        )
                    })
                }
            </View>
        )
    }

    return (
        <View style={styles.container}>
            {
                renderModal()
            }
            <View style={styles.headerView}>
                <Text style={[styles.headerText, styles.smallHeaderText]}>
                    {ADDR}
                </Text>
                <Text style={[styles.headerText, styles.smallHeaderText]}>
                    Order:
                </Text>
                <Text style={[styles.headerText, styles.bigHeaderText]}>
                    {rates.MAIN_RATE}
                </Text>
                <View style={[styles.inputContainer]}>
                    <Ionicons name="ios-paper" color={"#C4C4C9"} size={25} />
                    <TextInput
                        // multiline={true}
                        placeholder={"Add a note..."}
                        style={styles.input}
                        onChangeText={(note) => setNote(note)}
                    ></TextInput>
                </View>
                <Text style={[styles.headerText, styles.smallHeaderText]}>
                    Choose your payment method:
                </Text>
            </View>
            {
                balances ? renderButtons() : null
            }
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F8FA'
    },
    headerView: {
        flex: 1,
        padding: 20,
        backgroundColor: Colors.darkTint
    },
    headerText: {
        textAlignVertical: 'center',
        textAlign: 'center',
        color: 'white',
        fontFamily: 'lowercase',
        marginVertical: 5
    },
    smallHeaderText: {
        fontSize: 18,
        opacity: 0.75
    },
    bigHeaderText: {
        flex: 1,
        fontSize: 60,
        fontWeight: 'bold'
    },
    buttonsView: {
        flex: 1
    },
    paymentMethodButton: {
        height: 60,
        width: Layout.window.width - 20,
        display: 'flex',
        flexDirection: 'row',
        paddingHorizontal: 10,
        borderRadius: 10,
        elevation: 2,
        marginVertical: 10,
        marginHorizontal: 10,
        backgroundColor: 'white'
    },
    disabledButton: {
        opacity: 0.8
    },
    left: {
        flex: 1,
        flexDirection: "row",
        alignItems: 'center',
        justifyContent: 'flex-start'
    },
    right: {
        flex: 1,
        flexDirection: "row",
        alignItems: 'center',
        justifyContent: 'flex-end'
    },
    paymentMethodIcon: {
        fontWeight: 'bold',
        fontSize: 25,
        marginRight: 20
    },
    paymentMethodLabel: {
        fontWeight: 'bold',
        fontSize: 15
    },
    paymentMethodAmount: {
        fontWeight: 'bold',
        fontSize: 25,
        opacity: 0.5
    },
    green: {
        color: "green"
    },
    red: {
        color: 'red'
    },
    inputContainer: {
        flex: 1,
        backgroundColor: "#FFFFFF",
        paddingHorizontal: 10,
        borderRadius: 10,
        borderTopLeftRadius: 10,
        flexDirection: "row",
        alignItems: "center",
    },
    input: {
        fontSize: 18,
        marginLeft: 10,
        height: '100%',
        width: '100%',
        fontFamily: 'lowercase',
    },
})
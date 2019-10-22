import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { AsyncStorage, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { TextInput } from 'react-native-gesture-handler';
import StyledModal from '../components/StyledModal';
import { BalanceRows, getRates, rateKeys } from "../constants/API";
import Colors from '../constants/Colors';
import Layout from '../constants/Layout';

export default class PayForPackageScreen extends React.Component {
    state = {
        balances: null,
        note: '',
        modalOn: '',
        ADDR: '',
        rates: null,
        pkg: null
    }
    componentWillMount() {
        this.setState({ pkg: this.props.navigation.getParam('pkg') })
        this.setState({ ADDR: this.props.navigation.getParam('ADDR') })
        getRates(this.props.navigation.getParam('pkg'))
            .then(async (rates) => {
                this.setState({ rates })
            })
        AsyncStorage.getItem('balances')
            .then(r => {
                r = JSON.parse(r)
                let balanceRows = new BalanceRows()
                for (let key in balanceRows) {
                    balanceRows[key].amount = r[key];
                }
                this.setBalances(balanceRows)
            })
    }

    setBalances(value) {
        this.state.balances = value;
    }

    setNote(value) {
        this.state.note = value;
    }

    toggleModal(value) {
        this.state.modalOn = value;
    }

    isEnough = (key) => {
        const balance = +this.state.balances[key].amount
        const rate = +this.state.rates[rateKeys[key]]
        return balance >= rate
    }

    buy = async (balance, key) => {
        // const body = this.props.navigation.getParam('body')
        // body.append('NOTE', this.state.note)
        // body.append('BALANCE', key)
        this.toggleModal(true);
        // const endpoint = 'https://baramiwarehouse.com/UserApiController/order';
        // return fetch(endpoint, {
        //     method: "POST",
        //     body
        // })
        //     .then(async (r) => {
        //         this.toggleModal(true)
        //     })
    }

    renderModal = () => {
        return (
            this.state.modalOn
                ?
                <StyledModal
                    modalType='success'
                    text={'Order successfully placed'}
                    cancel={() => this.props.navigation.navigate("PackageListScreen")}
                    ok={() => this.props.navigation.navigate("PackageListScreen")}
                />
                :
                null
        )
    }

    renderButtons = () => {
        return (
            <View style={styles.buttonsView}>
                {
                    Object.keys(this.state.balances)
                        .filter(key => key != 'OCEAN')
                        .map((key, i) => {
                            const balance = this.state.balances[key]
                            return (
                                <TouchableOpacity
                                    key={i}
                                    onPress={() => this.buy(balance, key)}
                                    disabled={!this.isEnough(key)}
                                    style={[styles.paymentMethodButton,
                                    !this.isEnough(key)
                                    && styles.disabledButton]}>
                                    <View style={styles.left}>
                                        <Text style={styles.paymentMethodIcon}>
                                            {balance.icon}
                                        </Text>
                                        <Text style={styles.paymentMethodLabel}>
                                            {balance.label}
                                            {
                                                !this.isEnough(key) ? ' (insufficient funds)' : null
                                            }
                                        </Text>
                                    </View>
                                    <View style={styles.right}>
                                        <Text style={[styles.paymentMethodAmount,
                                        this.isEnough(key) ? styles.green : styles.red]}>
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
    render() {

        return (
            this.state.rates
                ?
                <View style={styles.container}>
                    {
                        this.renderModal()
                    }
                    <View style={styles.headerView}>
                        <Text style={[styles.headerText, styles.smallHeaderText]}>
                            {this.state.ADDR}
                        </Text>
                        <Text style={[styles.headerText, styles.smallHeaderText]}>
                            Order:
                </Text>
                        <Text style={[styles.headerText, styles.bigHeaderText]}>
                            {this.state.rates.MAIN_RATE}
                        </Text>
                        <View style={[styles.inputContainer]}>
                            <Ionicons name="ios-paper" color={"#C4C4C9"} size={25} />
                            <TextInput
                                // multiline={true}
                                placeholder={"Add a note..."}
                                style={styles.input}
                                onChangeText={(note) => this.setNote(note)}
                            ></TextInput>
                        </View>
                        <Text style={[styles.headerText, styles.smallHeaderText]}>
                            Choose your payment method:
                </Text>
                    </View>
                    {
                        this.state.balances ? this.renderButtons() : null
                    }
                </View>
                :
                null
        )
    }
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
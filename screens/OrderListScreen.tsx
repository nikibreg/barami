import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import EmptyList from '../components/EmptyList';
import { token } from '../constants/API';
import Colors from '../constants/Colors';
import Layout from '../constants/Layout';
import NavigationService from '../constants/NavigationService';
import Order from '../types/Order';
export default class OrderListScreen extends React.Component {
    state = {
        orders: [],
        refreshing: false
    }
    timer;
    componentWillMount() {
        this.getOrders()
        this.didFocusSubscription = this.props.navigation.addListener(
            'willFocus',
            payload => {
                console.log('settimer')
                this.timer = setInterval(() => this.getOrders, 12 * 1000)
            }
        );

        this.didBlurSubscription = this.props.navigation.addListener(
            'willBlur',
            payload => {
                console.log('cleartimer')
                clearInterval(this.timer)
            }
        );
    }

    componentWillUnmount() {
        this.didFocusSubscription.remove();
        this.didBlurSubscription.remove();
    }

    setOrders(orders) {
        this.setState({ orders })
    }

    toggleRefreshing() {
        this.setState({
            refreshing: !this.state.refreshing
        })
    }

    async getOrders() {
        const endpoint = 'https://baramiwarehouse.com/UserApiController/orderList';
        const TOKEN = await token()
        const body = new FormData();
        body.append('TOKEN', TOKEN)

        this.toggleRefreshing()
        fetch(endpoint, {
            method: 'post',
            body
        })
            .then(r => r.json())
            .then(json => {
                if (json) {
                    const { ORDERS } = json;
                    console.log(ORDERS)
                    try {
                        this.setOrders(ORDERS)
                    } catch (error) {
                        console.log(error)
                    }
                }
                this.toggleRefreshing()
            })
    }

    goToOrder(order: Order) {
        NavigationService.navigate('OrderScreen', {
            orderId: order.ID
        })
    }

    renderOrder(order, i) {
        return (
            <TouchableOpacity
                key={i}
                activeOpacity={0.6}
                onPress={() => this.goToOrder(order)}
                style={styles.listItem}>
                <View style={styles.statusView}>
                    <View style={[styles.statusIconContainer, styles.CargoStatusIcon, styles.center]}>
                        <Ionicons style={styles.statusIcon}
                            name={'ios-cube'} />
                    </View>
                    <Text style={styles.statusText}>{order.TO_CITY}</Text>
                </View>
                <View style={{ flex: 1 }}>
                    <Text style={styles.textViewContainerHeading}>
                        {order.STATUS}
                    </Text>
                    <View style={{ display: "flex", flexDirection: "row" }}>
                        <Text style={styles.locationText}>
                            {new Date(order.INIT_TIME).toLocaleDateString()}
                        </Text>
                    </View>
                    <Text style={styles.positiveBalanceText}>
                        {order.TO_ADDRESS}
                    </Text>
                </View>
                <View style={[styles.center, { width: 50 }]}>
                    <Ionicons size={30} color="#C6CCD1" name="ios-arrow-forward" />
                </View>
            </TouchableOpacity>

        )
    }

    render() {
        return (
            <FlatList
                renderItem={({ item, index }) => this.renderOrder(item, index)}
                data={this.state.orders}
                ListEmptyComponent={
                    <EmptyList
                        source={require('../assets/images/illustrations/no-offers.png')}
                        text='No offers' />
                }
                refreshControl={
                    <RefreshControl
                        refreshing={this.state.refreshing}
                        onRefresh={this.getOrders.bind(this)}
                    />
                }
                style={styles.container} />
        )
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,

    },
    MainContainer: {
        flex: 1,
        // paddingTop: Platform.OS === 'ios' ? 20 : 30,
        backgroundColor: '#ffffff',
        padding: 5,
        justifyContent: "center"
    },
    listItem: {
        flex: 1,
        flexDirection: 'row',
        paddingTop: 16,
        paddingBottom: 16,
        marginHorizontal: 10,
        paddingHorizontal: 15,
        borderWidth: 0.1,
        marginVertical: 10,
        borderRadius: 10,
        borderColor: "gray"
    },
    textViewContainerHeading: {
        fontSize: 18,
        color: '#000000',
        fontWeight: 'bold',
    },
    locationText: {

    },
    statusText: {
        textAlign: "center",
        color: "#C6CCD1",
        fontSize: 12
    },
    negativeBalanceText: {
        color: "red"
    },
    positiveBalanceText: {
        // color: "green"
    },
    seeMoreButton: {
        display: "none",
        backgroundColor: Colors.tintColor,
        flex: null,
        borderRadius: 10,
        padding: 10
    },
    seeMoreButtonText: {
        color: "white",
        textAlignVertical: "center",
        textAlign: "center",
    },
    center: {
        alignItems: "center",
        justifyContent: "center",
        display: "flex"
    },
    statusView: {
        marginRight: 15
    },
    statusIconContainer: {
        height: 50,
        width: 50,
        borderRadius: 50,
    },
    CargoStatusIcon: {
        backgroundColor: Colors.tintColor,
    },
    CarStatusIcon: {
        backgroundColor: Colors.darkTint
    },
    statusIcon: {
        color: "white",
        fontSize: 30
    },
    emptyListView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: Layout.window.width / 4,
        marginTop: Layout.window.width / 2,
        display: 'flex',
        opacity: 0.5,
        width: Layout.window.width / 2,
        height: Layout.window.width / 2 + 45,

    },
    emptyListImage: {
        backgroundColor: 'whitesmoke',
        borderRadius: Layout.window.width / 2,
        width: Layout.window.width / 2,
        height: Layout.window.width / 2,
    },
    emptyListText: {
        flex: 1,
        fontSize: 15,
        textAlign: 'center',
        textAlignVertical: 'bottom',
        fontFamily: 'lowercase',
        textTransform: 'uppercase',
    }
})
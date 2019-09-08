import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import EmptyList from '../components/EmptyList';
import { getOffers } from '../constants/API';
import Colors from '../constants/Colors';
import Layout from '../constants/Layout';
import NavigationService from '../constants/NavigationService';
import Offer from '../types/Offer';
export default class OfferListScreen extends React.Component {
    state = {
        offers: [],
        refreshing: false
    }

    constructor(props) {
        super(props)
    }

    async getOffers() {
        this.toggleRefreshing()
        getOffers()
            .then(json => {
                const { OFFERS } = json;
                if (OFFERS) {
                    this.setState({ offers: OFFERS })
                }
                this.toggleRefreshing()
            })
    }

    toggleRefreshing() {
        this.setState({ refreshing: !this.state.refreshing })
    }


    timer;
    componentWillMount() {
        this.getOffers()
        this.didFocusSubscription = this.props.navigation.addListener(
            'willFocus',
            payload => {
                console.log('settimer')
                this.timer = setInterval(this.getOffers, 12 * 1000)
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

    goToOffer(offer: Offer) {
        NavigationService.navigate('OfferScreen', {
            offer
        })
    }

    renderItem(offer, i) {
        return (
            <TouchableOpacity
                key={i}
                activeOpacity={0.6}
                onPress={this.goToOffer.bind(this, offer)}
                style={styles.listItem}>
                <View style={styles.statusView}>
                    <View style={[styles.statusIconContainer, styles.CargoStatusIcon, styles.center]}>
                        <Ionicons style={styles.statusIcon}
                            name={'ios-cube'} />
                    </View>
                    <Text style={styles.statusText}>{offer.TO_CITY}</Text>
                </View>
                <View style={{ flex: 1 }}>
                    <Text style={styles.textViewContainerHeading}>
                        {offer.STATUS}
                    </Text>
                    <View style={{ display: "flex", flexDirection: "row" }}>
                        <Text style={styles.locationText}>
                            {new Date(offer.INIT_TIME).toLocaleDateString()}
                        </Text>
                    </View>
                    <Text style={styles.positiveBalanceText}>
                        {offer.TO_ADDRESS}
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
                data={this.state.offers}
                renderItem={({ item, index }) => (this.renderItem(item, index))}
                maxToRenderPerBatch={10}
                ListEmptyComponent={
                    <EmptyList
                        source={require('../assets/images/illustrations/no-offers.png')}
                        text='No offers' />
                }
                refreshControl={
                    <RefreshControl
                        onRefresh={() => this.getOffers()}
                        refreshing={this.state.refreshing}
                    />
                }
                style={styles.scrollView}>

            </FlatList>
        )
    }
}

const styles = StyleSheet.create({
    scrollView: {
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
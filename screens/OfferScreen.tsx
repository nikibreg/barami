import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View, SafeAreaView } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { token, isTrue } from '../constants/API';
import Offer from '../types/Offer';

export default class OfferScreen extends React.Component {
    state = {
        offer: null as Offer
    }
    constructor(props) {
        super(props)
    }
    componentWillMount() {
        const offer: Offer = this.props.navigation.getParam('offer')
        this.setState({
            offer
        })
    }

    handleTakenOffer() {

    }

    async takeOrder() {
        const endpoint = 'https://baramiwarehouse.com/UserApiController/takeOrder';
        const body = new FormData();
        const TOKEN = await token()
        body.append('ID', this.state.offer.ID);
        body.append('TOKEN', TOKEN);
        return fetch(endpoint, {
            method: 'post',
            body
        })
            .then(r => r.json())
            .then(json => {
                if (isTrue(json.error)) {
                    this.handleTakenOffer()
                } else {
                    this.props.navigation.navigate('OrderScreen', {
                        orderId: this.state.offer.ID
                    })
                }
            })
    }

    renderMap() {
        const deltas = {
            latitudeDelta: 0.01,
            longitudeDelta: 0.01
        }
        const fromLoc = {
            latitude: +this.state.offer.FROM_LAT,
            longitude: +this.state.offer.FROM_LONG
        }
        const toLoc = {
            latitude: +this.state.offer.TO_LAT,
            longitude: +this.state.offer.TO_LONG
        }
        const toRegion = {
            ...toLoc,
            ...deltas
        }
        const fromRegion = {
            ...fromLoc,
            ...deltas
        }
        return (
            this.state.offer
                ?
                <MapView
                    style={styles.mapView}
                    initialRegion={toRegion}
                    key='AIzaSyB8XZKE5kUzfCnQw9eichhuolFToO_I2rM'>
                    <Marker pinColor='blue' coordinate={fromRegion} />
                    <Marker pinColor='red' coordinate={toRegion} />
                </MapView>
                :
                <ActivityIndicator style={{ flex: 1 }} />
        )
    }

    renderDetails() {
        return (
            <SafeAreaView style={styles.offerInfoView}>
                <View style={styles.offerDetailsView}>
                    <Text style={styles.otherInfo}>
                        From:
                    </Text>
                    <Text style={styles.addressText}>
                        {this.state.offer.TO_ADDRESS}
                    </Text>
                    <Text style={styles.otherInfo}>
                        To:
                    </Text>
                    <Text style={styles.addressText}>
                        {this.state.offer.FROM_ADDRESS}
                    </Text>
                </View>
                <TouchableOpacity
                    onPress={this.takeOrder.bind(this)}
                    style={styles.button}>
                    <Text style={styles.buttonText}>Accept</Text>
                </TouchableOpacity>
            </SafeAreaView>
        )
    }

    render() {
        return (
            <View style={styles.container}>
                {this.renderMap()}
                {this.renderDetails()}
            </View>
        )
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    mapView: {
        flex: 1
    },
    offerInfoView: {
        flex: 1,
        display: 'flex',
        justifyContent: 'flex-end'
    },
    offerDetailsView: {
        flex: 1,
        marginHorizontal: 20,
        justifyContent: 'center',
        alignItems: 'center'
    },
    addressText: {
        flex: 1,
        fontFamily: 'lowercase',
        fontWeight: 'bold',
        textAlign: 'center',
        fontSize: 20,
        textAlignVertical: 'top'
    },
    otherInfo: {
        flex: 1,
        fontSize: 20,
        fontFamily: 'lowercase',
        color: 'lightgray',
        textAlign: 'center',
        textAlignVertical: 'bottom'
    },
    button: {
        height: 50,
        width: '100%',
        backgroundColor: '#73DA85',
    },
    buttonText: {
        flex: 1,
        fontSize: 20,
        fontFamily: 'lowercase',
        color: 'white',
        textAlign: 'center',
        textAlignVertical: 'center',
    },
    detailRow: {
        display: 'flex',
        flexDirection: 'row',
        flex: 1
    }
})
import React from 'react';
import { StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { getOffers } from '../constants/API';
import Offer from '../types/Offer';

const deltas = {
    latitudeDelta: 0.1,
    longitudeDelta: 0.1,
}

export default class OfferMapScreen extends React.Component {
    state = {
        region: null,
        markers: null
    }

    setRegion(region) {
        this.setState({
            region: {
                ...region,
                ...deltas
            }
        })
    }

    setMarkers(markers) {
        this.setState({ markers })
    }

    timer;
    componentWillMount() {
        navigator.geolocation.getCurrentPosition(position => this.setRegion(position.coords))

        if (!this.state.markers) {
            getOffers()
                .then(({ OFFERS }) => this.setOffers(OFFERS))
            this.didFocusSubscription = this.props.navigation.addListener(
                'willFocus',
                payload => {
                    console.log('settimer')
                    this.timer = setInterval(() => {
                        getOffers()
                            .then(({ OFFERS }) => this.setOffers(OFFERS))
                    }, 12 * 1000)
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

    }

    componentWillUnmount() {
        this.didFocusSubscription.remove();
        this.didBlurSubscription.remove();
    }

    setOffers(Offers) {
        let markers = [];
        Offers
            .filter(ofr => ofr.TO_LAT && ofr.TO_LONG)
            .forEach((ofr: Offer) => {
                markers = markers.concat([
                    // {
                    //     coordinate: {
                    //         latitude: +ofr.FROM_LAT,
                    //         longitude: +ofr.FROM_LONG,
                    //         ...deltas
                    //     },
                    //     title: ofr.FROM_ADDRESS,
                    //     description: ofr.INIT_USER_NOTE ? ofr.INIT_USER_NOTE : ofr.INIT_TIME
                    // },
                    {
                        coordinate: {
                            latitude: +ofr.TO_LAT,
                            longitude: +ofr.TO_LONG,
                            ...deltas
                        },
                        title: ofr.TO_ADDRESS,
                        description: ofr.INIT_USER_NOTE ? ofr.INIT_USER_NOTE : ofr.INIT_TIME
                    }
                ])

            })
        this.setMarkers(markers)
    }

    renderMarkers() {
        return this.state.markers.map((marker, i) => (
            <Marker key={i} {...marker} />
        ))
    }

    render() {

        return (
            <MapView style={styles.mapView} key='AIzaSyB8XZKE5kUzfCnQw9eichhuolFToO_I2rM'
                showsUserLocation={true}
                region={this.state.region}
            >
                {
                    this.state.markers ? this.renderMarkers() : null
                }
            </MapView >
        )
    }
}

const styles = StyleSheet.create({
    mapView: {
        flex: 1
    }
})
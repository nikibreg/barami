import React from 'react';
import { StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { getPackages } from '../constants/API';

const deltas = {
    latitudeDelta: 50,
    longitudeDelta: 50,
}

export default class AllLocationsScreen extends React.Component {
    state = {
        region: null,
        markers: null
    }

    setRegion(region) {
        this.setState({ region })
    }

    setMarkers(markers) {
        this.setState({ markers })
    }

    timer;
    componentWillMount() {
        navigator.geolocation.getCurrentPosition(position => this.setRegion(position.coords))

        if (!this.state.markers) {
            getPackages()
                .then(packages => this.setPackages(packages))
            this.didFocusSubscription = this.props.navigation.addListener(
                'willFocus',
                payload => {
                    console.log('settimer')
                    this.timer = setInterval(() => {
                        getPackages()
                            .then(packages => this.setPackages(packages))
                    }, 12 * 1000)
                }
            );
        }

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


    setPackages(packages) {
        let markers = packages
            .filter(pkg => pkg.LAT && pkg.LONG)
            .map(pkg => {
                let marker = {
                    coordinate: {
                        latitude: +pkg.LAT,
                        longitude: +pkg.LONG,
                        ...deltas
                    },
                    title: pkg.LOCATION,
                    description: pkg.trackingnumber ? pkg.trackingnumber : pkg.STATUS
                }
                return marker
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
                followsUserLocation={false}
                showsUserLocation={true}
                initialRegion={
                    this.state.region ? {
                        ...this.state.region,
                        ...deltas
                    } : null}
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
import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { getPackages } from '../constants/API';

const deltas = {
    latitudeDelta: 0.1,
    longitudeDelta: 0.1,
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

    componentWillMount() {
        navigator.geolocation.getCurrentPosition(position => this.setRegion(position.coords))

        if (!this.state.markers) {
            getPackages()
            .then(packages => this.setPackages(packages))
            setInterval(() => {
                getPackages()
                .then(packages => this.setPackages(packages))
            }, 10 * 1000)
        }

    }


    setPackages(packages) {
        console.log('inside setpackages')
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
            <MapView style={styles.mapView} key='5uxzw0c56bl368163'
                showsUserLocation={true}
                followsUserLocation={true}
                region={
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
import React, { useState } from 'react'
import { StyleSheet, View, ActivityIndicator } from "react-native";
import MapView, { Marker } from "react-native-maps";
import Order from '../types/Order';

const deltas = {
    latitudeDelta: 0.01,
    longitudeDelta: 0.01
}

export default function OrderScreen(props) {
    const order: Order = props.navigation.getParam('order')
    const [initialRegion, setInitialRegion] = useState();
    const fromMarker = {
        latitude: +order.FROM_LAT,
        longitude: +order.FROM_LONG,
        ...deltas
    }
    const toMarker = {
        latitude: +order.TO_LAT,
        longitude: +order.TO_LONG,
        ...deltas
    }
    if (!initialRegion) {
        window.navigator.geolocation.getCurrentPosition(position => {
            setInitialRegion(position.coords)
        })
    }

    const renderMarkers = () => {
        const markers = [
            <Marker
                key={'from'}
                pinColor={'blue'}
                coordinate={fromMarker} />,
            <Marker
                key={'to'}
                pinColor={'red'}
                coordinate={toMarker} />
        ]
        return markers
    }

    return (
        <View style={styles.container}>
            {
                initialRegion
                    ?
                    <MapView
                        style={styles.mapView}
                        showsUserLocation={true}
                        followsUserLocation={true}
                        initialRegion={{
                            ...initialRegion,
                            ...deltas
                        }}
                        key='5uxzw0c56bl368163'>
                        {
                            renderMarkers()
                        }
                    </MapView>
                    :
                    <ActivityIndicator style={{ flex: 1 }} />
            }
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    mapView: {
        flex: 1
    }
})
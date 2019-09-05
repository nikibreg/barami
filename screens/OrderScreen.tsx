import React, { useState } from 'react'
import { StyleSheet, View, ActivityIndicator, TouchableOpacity, Text } from "react-native";
import MapView, { Marker, Polyline } from "react-native-maps";
import Order from '../types/Order';
import polyline from '@mapbox/polyline'
import Colors from '../constants/Colors';
import Layout from '../constants/Layout';
const deltas = {
    latitudeDelta: 0.01,
    longitudeDelta: 0.01
}

const getPolyline = (from, to) => {
    const endpoint = `https://maps.googleapis.com/maps/api/directions/json?origin=${from.latitude},${from.longitude}&destination=${to.latitude},${to.longitude}&key=AIzaSyB8XZKE5kUzfCnQw9eichhuolFToO_I2rM`
    return fetch(endpoint)
        .then(r => r.json())
        .then(json => {
            const { points } = json.routes[0].overview_polyline
            const decoded: number[][] = polyline.decode(points);
            return decoded.map(points => ({ latitude: points[0], longitude: points[1] }))
        })
}

export default function OrderScreen(props) {

    const order: Order = props.navigation.getParam('order')
    const [initialRegion, setInitialRegion] = useState();
    const [polyline, setPolyline] = useState()
    const [timerFn, setTimerFn] = useState();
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

    const init = async () => {
        if (!initialRegion) {
            window.navigator.geolocation.getCurrentPosition(async (position) => {
                setInitialRegion(position.coords)
            })
        }
    }

    init()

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

    const togglePolyline = () => {
        if (polyline) {
            if (timerFn) {
                console.log('clear')
                clearInterval(timerFn)
                setTimerFn(null)
            }
            setPolyline(null)
        } else {
            const turnOn = async () => {
                const polyline = await getPolyline(initialRegion, toMarker)
                setPolyline(polyline)
                console.log('set')
            }
            turnOn()
            setTimerFn(setInterval(turnOn, 10 * 1000))
        }
    }

    const renderPolyline = () => {
        return (
            <Polyline
                coordinates={polyline}
                strokeColor={Colors.tintColor}
                strokeWidth={5}
                key='AIzaSyB8XZKE5kUzfCnQw9eichhuolFToO_I2rM' />
        )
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
                        {
                            polyline
                                ?
                                renderPolyline()
                                :
                                null
                        }
                    </MapView>
                    :
                    <ActivityIndicator style={{ flex: 1 }} />
            }
            <TouchableOpacity
                style={styles.toggleButton}
                onPress={togglePolyline}>
                <Text style={styles.toggleButtonText}>
                    {
                        (polyline ? 'Hide' : 'See') + ' directions'
                    }
                </Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    mapView: {
        flex: 1
    },
    toggleButtonText: {
        color: "white",
        fontSize: 18,
        fontFamily: 'lowercase',
        textTransform: 'uppercase'
    },
    toggleButton: {
        zIndex: 1,
        width: '90%',
        left: Layout.window.width * 0.1 / 2,
        position: 'absolute',
        bottom: 0,
        backgroundColor: Colors.tintColor,
        height: 50,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        marginVertical: 10,
    },

})
import polyline from '@mapbox/polyline';
import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import MapView, { Marker, Polyline } from "react-native-maps";
import { getOrderById } from '../constants/API';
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

export default class OrderScreen extends React.Component {

    state = {
        order: null,
        fromMarker: null,
        toMarker: null,
        initialRegion: null,
        polyline: null,
        timerFn: null
    }

    constructor(props) {
        super(props)
    }

    setOrder(order) {
        console.log('order', order)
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
        this.setState({ 
            order, 
            fromMarker, 
            toMarker 
        })
    }

    setInitialRegion(initialRegion) {
        this.setState({ initialRegion })
    }

    setPolyline(polyline) {
        this.setState({ polyline })
    }

    setTimerFn(timerFn) {
        this.setState({ timerFn })
    }

    componentWillMount() {
        this.init()
        setInterval(this.init.bind(this), 10 * 1000)

    }

    async init() {
        const orderId = this.props.navigation.getParam('orderId')
        getOrderById(orderId)
            .then(order => {
                this.setOrder(order)
            })
        if (!this.state.initialRegion) {
            window.navigator.geolocation.getCurrentPosition(async (position) => {
                this.setInitialRegion(position.coords)
            })
        }
    }

    renderMarkers() {
        const markers = [
            <Marker
                key={'from'}
                pinColor={'blue'}
                coordinate={this.state.fromMarker} />,
            <Marker
                key={'to'}
                pinColor={'red'}
                coordinate={this.state.toMarker} />
        ]
        return markers
    }

    togglePolyline() {
        if (this.state.polyline) {
            if (this.state.timerFn) {
                console.log('clear')
                clearInterval(this.state.timerFn)
                this.setTimerFn(null)
            }
            this.setPolyline(null)
        } else {
            const turnOn = async () => {
                const polyline = await getPolyline(this.state.initialRegion, this.state.toMarker)
                this.setPolyline(polyline)
                console.log('set')
            }
            turnOn()
            this.setTimerFn(setInterval(turnOn, 10 * 1000))
        }
    }

    renderPolyline() {
        return (
            <Polyline
                coordinates={this.state.polyline}
                strokeColor={Colors.tintColor}
                strokeWidth={5}
                key='AIzaSyB8XZKE5kUzfCnQw9eichhuolFToO_I2rM' />
        )
    }

    render = () => (
        <View style={styles.container} >
            {
                this.state.order && this.state.initialRegion
                    ?
                    <MapView
                        style={styles.mapView}
                        showsUserLocation={true}
                        followsUserLocation={true}
                        initialRegion={{
                            ...this.state.initialRegion,
                            ...deltas
                        }}
                        key='5uxzw0c56bl368163'>
                        {
                            this.renderMarkers()
                        }
                        {
                            this.state.polyline
                                ?
                                this.renderPolyline()
                                :
                                null
                        }
                    </MapView>
                    :
                    <ActivityIndicator style={{ flex: 1 }} />
            }
            <TouchableOpacity
                style={styles.toggleButton}
                onPress={this.togglePolyline.bind(this)}>
                <Text style={styles.toggleButtonText}>
                    {
                        (this.state.polyline ? 'Hide' : 'See') + ' directions'
                    }
                </Text>
            </TouchableOpacity>
        </View >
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
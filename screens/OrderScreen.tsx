import polyline from '@mapbox/polyline';
import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import MapView, { Marker, Polyline } from "react-native-maps";
import StyledModal from '../components/StyledModal';
import { doneRequest, getOrderById, isTrue, pickupRequest, userInfo } from '../constants/API';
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
        timerFn: null,
        carMarker: null
    }

    constructor(props) {
        super(props)
    }

    async setOrder(order) {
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
        let carMarker = !this.state.isDriver ? {
            latitude: +order.CAR_LAT,
            longitude: +order.CAR_LONG,
            ...deltas
        } : null
        this.setState({
            order,
            fromMarker,
            toMarker,
            carMarker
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

    timer
    componentWillMount() {
        userInfo()
            .then(string => JSON.parse(string))
            .then(json => {
                this.setState({ isDriver: isTrue(json.DRIVER) })
            })

        this.init()
        this.didFocusSubscription = this.props.navigation.addListener(
            'willFocus',
            payload => {
                console.log('settimer')
                this.timer = setInterval(this.init.bind(this), 12 * 1000)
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
        if (this.state.carMarker) {
            markers.push(<Marker
                key={'car'}
                pinColor={'yellow'}
                coordinate={this.state.carMarker} />)
        }
        return markers
    }

    renderButtonByStatus() {
        if (!this.state.isDriver) {
            return null;
        }
        let ok, cancel, buttonText;
        cancel = () => {
            this.setState({ showModal: false })
        }
        if (this.state.order.STATUS === 'TAKEN') {
            ok = () => {
                cancel()
                pickupRequest(this.state.order.ID)
            }
            buttonText = 'PICKED UP'
        } else if (this.state.order.STATUS === 'PICKED UP') {
            ok = () => {
                cancel()
                doneRequest(this.state.order.ID)
            }
            buttonText = 'DONE'
        } else {
            return null
        }
        return [
            <TouchableOpacity
                key='button'
                style={[styles.button, styles.driverActionButton]}
                onPress={() => this.setState({ showModal: true })}>
                <Text style={[styles.buttonText, styles.driverActionText]}>
                    {buttonText}
                </Text>
            </TouchableOpacity>,
            this.state.showModal &&
            <StyledModal
                key='modal'
                text='Are you sure?'
                modalType='warn'
                ok={ok}
                cancel={cancel}
            />
        ]
    }

    togglePolyline() {
        if (this.state.polyline) {
            if (this.state.timerFn) {
                clearInterval(this.state.timerFn)
                this.setTimerFn(null)
            }
            this.setPolyline(null)
        } else {
            const turnOn = async () => {
                const polyline = await getPolyline(this.state.initialRegion, this.state.toMarker)
                this.setPolyline(polyline)
            } 
            turnOn()
            this.setTimerFn(setInterval(turnOn, 12 * 1000))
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
                        followsUserLocation={false}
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
            {
                this.state.order ? this.renderButtonByStatus() : null
            }
            <TouchableOpacity
                activeOpacity={1}
                style={[styles.button, styles.statusButton]}>
                <Text style={[styles.buttonText, styles.statusButtonText]}>
                    {
                        this.state.order && `Status: ${this.state.order.STATUS}`
                    }
                </Text>
            </TouchableOpacity>
            <TouchableOpacity
                style={styles.button}
                onPress={this.togglePolyline.bind(this)}>
                <Text style={styles.buttonText}>
                    {
                        (this.state.polyline ? 'Hide' : 'View') + ' directions'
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
    buttonText: {
        color: "white",
        fontSize: 18,
        fontFamily: 'lowercase',
        textTransform: 'uppercase'
    },
    button: {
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
    statusButton: {
        backgroundColor: 'white',
        bottom: 60
    },
    statusButtonText: {
        color: Colors.tintColor
    },
    driverActionButton: {
        backgroundColor: Colors.tintColor,
        bottom: 120
    },
    driverActionText: {
        color: 'white'
    }

})
import _ from 'lodash';
import React from "react";
import { ActivityIndicator, BackHandler, Image, ImageBackground, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import PackageScreenMap from "../components/PackageScreenMap";
import { getRates, hasNegativeBalance, isTrue, token } from "../constants/API";
import Colors from "../constants/Colors";
import Layout from "../constants/Layout";
import Package from "../types/Package";
export default class PackageScreen extends React.Component {
    state = {
        showMap: false,
        isChoosing: false,
        locationInputValue: '',
        markerLocation: {},
        predictions: [],
        selectedPrediction: null,
        REGION: null,
        disabledButton: false,
        initialRegion: null,
        buttonType: ''
    }
    orders = []

    constructor(props) {
        super(props)
        this.onRegionChangeCompleteDebounced = _.debounce(this.onRegionChangeComplete, 200)
        this.onRegionChangeDebounced = _.debounce(this.onRegionChange, 200, {
            leading: true
        })
    }

    handleBackPress() {
        if (this.state.isChoosing) {
            this.setState({ isChoosing: false })
            return true
        }
        this.setState({
            showMap: false
        })
        return false
    }

    async setButtonType() {
        const pkg: Package = this.props.navigation.getParam('pkg')
        let buttonType: 'active' | 'shipping';

        const endpoint = 'https://baramiwarehouse.com/UserApiController/orderList';
        const TOKEN = await token()
        const body = new FormData();
        body.append('TOKEN', TOKEN)
        fetch(endpoint, {
            body,
            method: 'post'
        })
            .then(r => r.json())
            .then(result => {
                if (result) {
                    const { ORDERS } = result
                    this.orders = ORDERS

                    if (ORDERS.map(order => order.TRACKING_ID).includes(pkg.ID)) {
                        buttonType = 'shipping'
                        this.setState({ buttonType })
                    } else if (isTrue(pkg.GET_BUTTON)) {
                        buttonType = 'active'
                        this.setState({ buttonType })
                    }
                }
            })
    }

    componentWillMount() {
        window.navigator.geolocation.getCurrentPosition((position) => {
            this.setState({ markerLocation: position.coords })
        })
        BackHandler.addEventListener('hardwareBackPress', this.handleBackPress.bind(this))
        this.setButtonType()


        const pkg: Package = this.props.navigation.getParam('pkg');
        const marker = {
            latitude: +pkg.LAT,
            longitude: +pkg.LONG,
            title: pkg.LOCATION
        }
        if (!this.state.showMap) {
            if (marker.latitude && marker.longitude) {
                this.setState({ showMap: true, initialRegion: marker })
                this.onRegionChangeComplete(marker)
            } else {
                window.navigator.geolocation.getCurrentPosition(position => {
                    this.setState({ showMap: true, initialRegion: position.coords })
                    this.onRegionChangeComplete(position.coords)
                })
            }
        }
    }

    componentWillUnmount() {
        BackHandler.removeEventListener('hardwareBackPress', this.handleBackPress.bind(this)``)
    }

    startChooseLocation() {
        PackageScreen.navigationOptions = {
            title: 'Package',
        };

        this.setState({
            isChoosing: true
        })
    }

    onRegionChangeCompleteDebounced
    onRegionChangeComplete(region) {
        const { latitude, longitude } = region
        this.getAddressByLatLng(latitude, longitude)
            .then(addresses => {
                const closestMatch = addresses.results[0].formatted_address;
                const REGION = addresses.results[0].address_components.find(addr => addr.types.includes("sublocality_level_1")).long_name || '';
                const CITY = addresses.results[0].address_components.find(addr => addr.types.includes("administrative_area_level_1")).long_name || '';
                const COUNTRY = addresses.results[0].address_components.find(addr => addr.types.includes("country")).long_name || '';
                this.setState({
                    selectedPrediction: null,
                    locationInputValue: closestMatch,
                    predictions: [],
                    REGION,
                    CITY,
                    COUNTRY,
                    disabledButton: false,
                    markerLocation: region
                });
                (this.state)
            })
    }


    async chooseLocation() {
        const body = new FormData();
        const TOKEN = await token()
        const ID = this.props.navigation.getParam('pkg').ID
        const ADDR = this.state.locationInputValue
        const lat = this.state.markerLocation.latitude
        const long = this.state.markerLocation.longitude
        const REGION = this.state.REGION
        const CITY = this.state.CITY;
        const COUNTRY = this.state.COUNTRY;
        body.append('TOKEN', TOKEN)
        body.append('ID', ID)
        body.append('TO_ADDR', ADDR)
        body.append('TO_REGION', REGION)
        body.append('TO_CITY', CITY)
        body.append('TO_COUNTRY', COUNTRY)
        body.append('lat', lat)
        body.append('long', long)
        getRates(this.props.navigation.getParam('pkg'))
            .then(async (rates) => {
                this.props.navigation.navigate("DeliveryTariffScreen", {
                    body,
                    ADDR,
                    rates
                })
            })
    }

    getAddressByLatLng(latitude, longitude) {
        const apiKey = 'AIzaSyB8XZKE5kUzfCnQw9eichhuolFToO_I2rM'
        const sessionToken = '1234567890'
        const endpoint = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude}, ${longitude}&key=${apiKey}&sessiontoken=${sessionToken}&language=en`
        return fetch(endpoint)
            .then(r => r.json())
    }

    getLatLngByAddress(address: string) {
        const apiKey = 'AIzaSyB8XZKE5kUzfCnQw9eichhuolFToO_I2rM'
        const endpoint = `https://maps.googleapis.com/maps/api/geocode/json?address=${address}&key=${apiKey}&language=en`
        return fetch(endpoint)
            .then(r => r.json())
        // .then(json => json.results[0].geometry.location)
    }

    getAddressPredictions() {
        const { latitude, longitude } = this.state.markerLocation
        const latlng = `${latitude}, ${longitude}`
        const input = this.state.locationInputValue;
        const apiKey = 'AIzaSyB8XZKE5kUzfCnQw9eichhuolFToO_I2rM'
        const radius = 12 * 1000
        const endpoint = `https://maps.googleapis.com/maps/api/place/autocomplete/json?radius=${radius}&key=${apiKey}&location=${latlng}&input=${input}&language=en`
        return fetch(endpoint)
            .then(r => r.json())
            .then(json =>
                json.predictions.map(prediction => prediction.description)
            )
    }

    onLocInputChange(newInput) {
        this.setState({ locationInputValue: newInput })
        this.getAddressPredictions()
            .then(predictions => {
                this.setState({ predictions })
            })
    }

    selectPrediction(prediction) {
        this.getLatLngByAddress(prediction)
            .then((json) => {
                const { lat, lng } = json.results[0].geometry.location
                const REGION = json.results[0].address_components.find(addr => addr.types.includes("sublocality_level_1")).long_name || '';
                const CITY = json.results[0].address_components.find(addr => addr.types.includes("administrative_area_level_1")).long_name || '';
                const COUNTRY = json.results[0].address_components.find(addr => addr.types.includes("country")).long_name || '';

                this.setState({

                    locationInputValue: prediction,
                    markerLocation: {
                        latitude: lat,
                        longitude: lng
                    },
                    selectedPrediction: {
                        latitude: lat,
                        longitude: lng
                    },
                    predictions: [],
                    REGION,
                    CITY,
                    COUNTRY
                })
            })
    }

    renderIsChoosing() {

        const predictions = this.state.predictions.map((prediction, i) => (
            <Text key={i}
                style={styles.predictionText}
                onPress={() =>
                    this.selectPrediction(prediction)}>
                {prediction}
            </Text>
        ))

        const elements = [
            (
                <Image
                    key={0}
                    style={styles.centerMarker}
                    source={require('../assets/images/marker.png')}
                />
            ), (
                <TouchableOpacity
                    key={1}
                    disabled={this.state.disabledButton}
                    style={[styles.chooseLocationButton, this.state.disabledButton ? styles.disabledButton : null]}
                    onPress={this.chooseLocation.bind(this)}>
                    <Text style={styles.chooseLocationButtonText}>Here</Text>
                </TouchableOpacity>
            ), (
                <TextInput
                    key={2}
                    placeholder="Where..."
                    value={this.state.locationInputValue}
                    style={styles.locationInput}
                    onChangeText={this.onLocInputChange.bind(this)}
                />
            ), (
                <View key={3}
                    style={styles.predictionsView}>
                    {predictions}
                </View>
            ), (
                <ActivityIndicator key={4} size="large" color={Colors.tintColor} style={styles.loading} />
            )
        ]
        return elements
    }

    renderInfo(pkg) {
        return (
            <View style={styles.overlayContainer}>
                <ImageBackground
                    style={styles.imageBackground}
                    imageStyle={styles.image}
                    source={require('../assets/images/login-background.jpg')}
                >
                    <Text style={styles.locationText}>{pkg.LOCATION}</Text>

                </ImageBackground>

                <View style={styles.detailColumns}>
                    <View style={[styles.column, styles.labelColumn]}>
                        <View style={styles.row}>
                            <Text style={styles.detailLabel}>Credit:</Text>
                        </View>
                        <View style={styles.row}>
                            <Text style={styles.detailLabel}>Status:</Text>
                        </View>
                        <View style={styles.row}>
                            <Text style={styles.detailLabel}>TRACKING #:</Text>
                        </View>

                    </View>

                    <View style={[styles.column, styles.detailColumn]}>
                        <View style={styles.row}>
                            <Text style={[styles.detailText,
                            hasNegativeBalance(pkg)
                                ? styles.negativeBalance
                                : styles.positiveBalance]}>
                                {pkg.tracking_balance}
                            </Text>
                        </View>
                        <View style={styles.row}>
                            <Text style={styles.detailText}>
                                {pkg.STATUS}
                            </Text>
                        </View>
                        <View style={styles.row}>
                            <Text style={styles.detailText}>
                                {pkg.trackingnumber}
                            </Text>
                        </View>
                    </View>
                </View>

                {
                    this.renderButtons()
                }
            </View>
        )
    }

    onRegionChangeDebounced
    onRegionChange() {
        this.setState({ disabledButton: true })
    }

    goToOrder() {
        const pkg: Package = this.props.navigation.getParam('pkg')
        const pkgIndex = this.orders.map(order => order.TRACKING_ID).findIndex(id => id === pkg.ID)
        const order = this.orders[pkgIndex]
        this.props.navigation.navigate('OrderScreen', {
            orderId: order.ID
        })
    }

    renderButtons() {
        const showPayButton = this.props.navigation.getParam('pkg').balance != 0;
        return (
            [
                this.state.buttonType
                    ?
                    <TouchableOpacity
                        key={0}
                        style={[styles.button]}
                        onPress={
                            this.state.buttonType === 'active'
                                ?
                                this.startChooseLocation.bind(this)
                                :
                                this.goToOrder.bind(this)
                        }
                    >
                        <Text style={[styles.buttonText]}>
                            {
                                this.state.buttonType === 'active'
                                    ?
                                    'Start Delivery'
                                    :
                                    'View Order Status'
                            }
                        </Text>
                    </TouchableOpacity>
                    :
                    null
                ,
                showPayButton
                    ?
                    <TouchableOpacity
                        key={1}
                        style={[styles.button, styles.payButton]}
                        onPress={
                            () => {
                                this.props.navigation.navigate('PayForPackageScreen', {
                                    ADDR: '',
                                    pkg: this.props.navigation.getParam('pkg')
                                })
                            }
                        }
                    >
                        <Text style={[styles.buttonText, styles.payButtonText]}>
                            Pay
                        </Text>
                    </TouchableOpacity>
                    :
                    null
            ]

        )
    }

    render() {
        const pkg: Package = this.props.navigation.getParam('pkg');

        const marker = {
            latitude: +pkg.LAT,
            longitude: +pkg.LONG,
            title: pkg.LOCATION
        }

        return (
            <View style={styles.container}>
                {
                    this.state.showMap
                        ?
                        (
                            <PackageScreenMap
                                initialRegion={this.state.initialRegion}
                                marker={marker}
                                selectedPrediction={this.state.selectedPrediction}
                                onRegionChange={this.onRegionChangeDebounced.bind(this)}
                                onRegionChangeComplete={this.onRegionChangeCompleteDebounced.bind(this)}
                            >
                                {
                                    this.state.isChoosing
                                        ?
                                        this.renderIsChoosing()
                                        :
                                        null
                                }
                                {
                                    !this.state.isChoosing
                                    &&
                                    (
                                        this.renderInfo(pkg)
                                    )
                                }

                            </PackageScreenMap>
                        )
                        :
                        <ActivityIndicator style={{ flex: 1 }} />
                }

            </View>
        )
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        display: "flex"
    },
    overlayContainer: {
        display: "flex",
        position: "absolute",
        width: Layout.window.width - 10,
        height: "40%",
        backgroundColor: "white",
        borderRadius: 15,
        marginVertical: 5,
        alignSelf: "center",
        elevation: 10,
    },
    imageBackground: {
        flex: 1,
        display: "flex",
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
        borderTopEndRadius: 15,
        borderTopStartRadius: 15,
        backgroundColor: "black",
        justifyContent: "flex-end",
        padding: 10
    },
    image: {
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
        borderRadius: 15,
        opacity: 0.8
    },
    locationText: {
        color: 'white'
    },
    detailRows: {
        flex: 1,
        display: "flex",
    },
    detailColumns: {
        padding: 10,
        flex: 1,
        display: "flex",
        flexDirection: "row"
    },
    column: {
        display: "flex",
        justifyContent: "space-between"
    },
    labelColumn: {
    },
    detailColumn: {
        flex: 1,
        marginHorizontal: 5,
    },
    row: {
        display: "flex",
        marginVertical: 5,
    },
    detailLabel: {
        color: 'darkgray',
        fontFamily: 'lowercase',
        textTransform: 'uppercase'
    },
    detailText: {
        fontFamily: 'lowercase',
        textTransform: 'uppercase'
    },
    positiveBalance: {
        color: 'green'
    },
    negativeBalance: {
        color: 'red'
    },
    // isChoosingView: {
    //     flex: 1
    // },
    button: {
        marginHorizontal: 10,
        marginVertical: 10,
        backgroundColor: Colors.tintColor,
        height: 50,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
    },
    buttonText: {
        color: "white",
        fontSize: 18,
        fontFamily: 'lowercase',
        textTransform: 'uppercase'
    },
    payButton: {
        backgroundColor: 'white',
        borderColor: Colors.tintColor,
        borderWidth: 1
    },
    payButtonText: {
        color: Colors.tintColor
    },
    centerMarker: {
        position: 'absolute',
        left: '50%',
        top: '50%',
        width: 50,
        height: 50,
        transform: [
            { translateY: -50 },
            { translateX: -25 }
        ]
    },
    chooseLocationButton: {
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
    loading: {
        zIndex: 0,
        width: '90%',
        left: Layout.window.width * 0.1 / 2,
        position: 'absolute',
        bottom: 0,
        height: 50,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        marginVertical: 10,
    },
    chooseLocationButtonText: {
        color: "white",
        fontSize: 18,
        fontFamily: 'lowercase',
        textTransform: 'uppercase'
    },
    locationInput: {
        left: Layout.window.width * 0.1 / 2,
        marginVertical: 10,
        position: 'absolute',
        display: 'flex',
        height: 50,
        top: 0,
        width: '90%',
        paddingHorizontal: 20,
        opacity: 0.9,
        backgroundColor: 'white',
        textAlignVertical: 'center',
        color: Colors.tintColor,
        borderRadius: 10,
    },
    predictionsView: {
        width: '90%',
        position: 'absolute',
        paddingHorizontal: 20,
        top: 50,
        left: Layout.window.width * 0.1 / 2,
        backgroundColor: 'white',
        textAlignVertical: 'center',
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10,
        opacity: 0.9,
    },
    predictionText: {
        color: Colors.tintColor,
        textAlignVertical: 'center',
        height: 20,
        marginVertical: 5,
    },
    disabledButton: {
        opacity: 0
    },

})
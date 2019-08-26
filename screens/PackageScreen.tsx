import React from "react";
import { BackHandler, Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import PackageScreenMap from "../components/PackageScreenMap";
import { hasNegativeBalance } from "../constants/API";
import Colors from "../constants/Colors";
import Layout from "../constants/Layout";
import Package from "../types/Package";
var markers = [
    {
        latlng: {
            latitude: 41.622733,
            longitude: 41.622557,
        },
        title: 'My sweetheart',
        subtitle: '1234 Foo Drive'
    }
];
export default class PackageScreen extends React.Component {
    state = {
        showMap: true,
        isChoosing: false
    }
    constructor(props) {
        super(props)
    }
    markerLocation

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

    componentWillMount() {
        BackHandler.addEventListener('hardwareBackPress', this.handleBackPress.bind(this))
    }

    componentWillUnmount() {
        BackHandler.removeEventListener('hardwareBackPress', this.handleBackPress.bind(this)``)
    }

    startChooseLocation() {
        PackageScreen.navigationOptions = {
            title: 'გზავნილი',
        };

        this.setState({
            isChoosing: true
        })
    }

    onRegionChangeComplete(region) {
        this.markerLocation = region;
    }

    chooseLocation = () => {
        console.log(this.markerLocation)
    }

    renderIsChoosing() {
        return (
            <View style={styles.isChoosingContainer}>
                <TouchableOpacity style={styles.chooseLocationButton}
                    onPress={this.chooseLocation.bind(this)}>
                    <Text style={styles.chooseLocationButtonText}>აქ</Text>
                </TouchableOpacity>
                <View style={styles.centerMarkerContainer}>
                    <Image
                        style={styles.centerMarker}
                        source={require('../assets/images/marker.png')}
                    />
                </View>
            </View>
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
                                marker={marker}
                                onRegionChangeComplete={this.onRegionChangeComplete.bind(this)}
                            >
                                {
                                    this.state.isChoosing
                                    &&
                                    (
                                        this.renderIsChoosing()
                                    )
                                }
                                {
                                    !this.state.isChoosing
                                    &&
                                    (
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
                                                        <Text style={styles.detailLabel}>დავალიანება:</Text>
                                                    </View>
                                                    <View style={styles.row}>
                                                        <Text style={styles.detailLabel}>სტატუსი:</Text>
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

                                            <TouchableOpacity
                                                style={[styles.button]}
                                                onPress={() => this.startChooseLocation()}
                                            >
                                                <Text style={[styles.buttonText]}>
                                                    მომიტანე
                                            </Text>
                                            </TouchableOpacity>

                                        </View>
                                    )
                                }

                            </PackageScreenMap>
                        )
                        :
                        null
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
        // flex: 1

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
        fontFamily: 'geocaps'
    },
    detailText: {
        fontFamily: 'geocaps'
    },
    positiveBalance: {
        color: 'green'
    },
    negativeBalance: {
        color: 'red'
    },
    button: {
        marginHorizontal: 10,
        marginVertical: 10,
        // width: ,
        backgroundColor: Colors.tintColor,
        height: 50,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
    },
    buttonText: {
        color: "white",
        fontSize: 18,
        fontFamily: 'geocaps'
    },
    centerMarkerContainer: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    },
    centerMarker: {
        width: 50,
        height: 50,
        transform: [
            { translateY: -50 }
        ]
    },
    chooseLocationButton: {
        position: 'absolute',
        bottom: 0,
        width: '90%',
        marginHorizontal: (Layout.window.width - (Layout.window.width * 0.9)) / 2,
        marginVertical: 10,
        backgroundColor: Colors.tintColor,
        height: 50,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
    },
    chooseLocationButtonText: {
        color: "white",
        fontSize: 18,
        fontFamily: 'geocaps'
    },
    isChoosingContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        height: '100%',
        width: '100%'
    }
})
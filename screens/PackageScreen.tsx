import React from "react";
import { StyleSheet, View, Text, ImageBackground, Image, TouchableOpacity } from "react-native";
import Map from "../components/Map";
import Layout from "../constants/Layout";
import Package from "../types/Package";
import { hasNegativeBalance } from "../constants/API";
import Colors from "../constants/Colors";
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
    render() {
        const pkg: Package = this.props.navigation.getParam('pkg');
        const markers = [
            {
                latitude: +pkg.LAT,
                longitude: +pkg.LONG,
                title: pkg.LOCATION
            }
        ]
        return (
            <View style={styles.container}>
                <Map
                    markers={markers}
                >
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
                        // onPress={() => this.login()}
                        // disabled={!this.state.valid}
                        >
                            <Text style={[styles.buttonText]}>
                                მომიტანე
                            </Text>
                        </TouchableOpacity>

                    </View>
                </Map>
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
        height: "30%",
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
        borderTopEndRadius: 15,
        borderTopStartRadius: 15,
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
        marginVertical:10,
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
})
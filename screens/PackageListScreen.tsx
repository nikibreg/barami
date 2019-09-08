import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ActivityIndicator, FlatList, ImageBackground, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import EmptyList from '../components/EmptyList';
import { getPackages, hasNegativeBalance, isTrue } from '../constants/API';
import Colors from '../constants/Colors';
import NavigationService from '../constants/NavigationService';
import Package from '../types/Package';
const grayTruckPNG = require('../assets/images/truck-gray.png');
const colorTruckPNG = require('../assets/images/truck-color.png');
export default class PackageListScreen extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            isLoading: true,
            refreshig: false
        };
    }
    getPackages = async () => {
        this.setState({ refreshing: true })
        return getPackages()
            .then(packages => {
                this.setState({ refreshing: false })
                return packages
            })
            .then(responseJson => {
                this.setState({
                    isLoading: false,
                    dataSource: responseJson,
                });
            })
    }

    timer;
    componentDidMount() {
        this.getPackages()


        this.didFocusSubscription = this.props.navigation.addListener(
            'willFocus',
            payload => {
                console.log('settimer')
                this.timer = setInterval(this.getPackages, 12 * 1000)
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

    componentWillUnmount(){
        this.didFocusSubscription.remove();
        this.didBlurSubscription.remove();
    }



    goToDetails(pkg: Package) {
        NavigationService.navigate("PackageScreen", {
            pkg
        })
    }

    pkgVisual(pkg: Package): 'car' | 'cargo' {
        const type = pkg.cargo_type === 'vehicle' ? "car" : "cargo";
        return type
    }

    isPaid(pkg: Package) {
        return +pkg.CHARGES > 0 && +pkg.tracking_balance === 0;
    }

    render() {
        if (this.state.isLoading) {
            return (
                <View style={{ flex: 1, justifyContent: "center" }}>
                    <ActivityIndicator />
                </View>
            );
        } else {
            return (
                <View style={styles.MainContainer}>
                    <FlatList
                        refreshControl={
                            <RefreshControl
                                //refresh control used for the Pull to Refresh
                                refreshing={this.state.refreshing}
                                onRefresh={this.getPackages.bind(this)}
                            />
                        }

                        ListEmptyComponent={
                            <EmptyList
                                source={require('../assets/images/illustrations/no-messages.png')}
                                text='No packages' />
                        }
                        data={this.state.dataSource}
                        maxToRenderPerBatch={10}
                        renderItem={({ item, index }) => {
                            const pkg = item as Package;
                            return (
                                <TouchableOpacity
                                    key={index}
                                    activeOpacity={0.6}
                                    onPress={() => this.goToDetails(pkg)}
                                    style={styles.listItem}>
                                    <View style={styles.statusView}>
                                        <View style={[styles.statusIconContainer, this.pkgVisual(pkg) === 'car' ? styles.CarStatusIcon : styles.CargoStatusIcon, styles.center]}>
                                            <Ionicons style={styles.statusIcon}
                                                name={this.pkgVisual(pkg) === 'car' ? "ios-car" : 'ios-cube'} />
                                        </View>
                                        <Text style={styles.statusText}>{pkg.STATUS}</Text>
                                    </View>
                                    <View style={{ flex: 1 }}>
                                        <Text style={styles.textViewContainerHeading}>
                                            {pkg.trackingnumber}
                                        </Text>
                                        <View style={{ display: "flex", flexDirection: "row" }}>
                                            <Text style={styles.locationText}>{pkg.LOCATION}</Text>
                                        </View>

                                        <ImageBackground
                                            style={styles.balanceContainer}
                                            imageStyle={styles.truckIcon}
                                            source={
                                                isTrue(pkg.GET_BUTTON)
                                                    ?
                                                    colorTruckPNG
                                                    :
                                                    grayTruckPNG
                                            }
                                        >
                                            <Text style={hasNegativeBalance(pkg)
                                                ? styles.negativeBalanceText
                                                : styles.positiveBalanceText
                                            }>
                                                {
                                                    !this.isPaid(pkg)
                                                        ?
                                                        pkg.tracking_balance
                                                        :
                                                        'Paid'
                                                }
                                            </Text>
                                        </ImageBackground>

                                    </View>
                                    <View style={[styles.center, { width: 50 }]}>
                                        <Ionicons size={30} color="#C6CCD1" name="ios-arrow-forward" />
                                    </View>
                                </TouchableOpacity>
                            )
                        }}
                    />
                </View>
            );
        }
    }

}


const styles = StyleSheet.create({
    MainContainer: {
        flex: 1,
        // paddingTop: Platform.OS === 'ios' ? 20 : 30,
        backgroundColor: '#ffffff',
        padding: 5,
        justifyContent: "center"
    },
    listItem: {
        flex: 1,
        flexDirection: 'row',
        paddingTop: 16,
        paddingBottom: 16,
        marginHorizontal: 10,
        paddingHorizontal: 15,
        borderWidth: 0.1,
        marginVertical: 10,
        borderRadius: 10,
        borderColor: "gray"
    },
    textViewContainerHeading: {
        fontSize: 18,
        color: '#000000',
        fontWeight: 'bold',
    },
    locationText: {

    },
    statusText: {
        textAlign: "center",
        color: "#C6CCD1",
        fontSize: 12
    },
    negativeBalanceText: {
        color: "red",
        textAlign: 'right'
    },
    positiveBalanceText: {
        color: "green",
        textAlign: 'right'
    },
    seeMoreButton: {
        display: "none",
        backgroundColor: Colors.tintColor,
        flex: null,
        borderRadius: 10,
        padding: 10
    },
    seeMoreButtonText: {
        color: "white",
        textAlignVertical: "center",
        textAlign: "center",
    },
    center: {
        alignItems: "center",
        justifyContent: "center",
        display: "flex"
    },
    statusView: {
        marginRight: 15
    },
    statusIconContainer: {
        height: 50,
        width: 50,
        borderRadius: 50,
    },
    CargoStatusIcon: {
        backgroundColor: Colors.tintColor,
    },
    CarStatusIcon: {
        backgroundColor: Colors.darkTint
    },
    statusIcon: {
        color: "white",
        fontSize: 30
    },
    balanceContainer: {
        flex: 1,
        display: 'flex',
        justifyContent: 'center'
    },
    truckIcon: {
        flex: 1,
        height: 32,
        width: 32,
        alignSelf: 'flex-end',
        marginRight: 10,
        resizeMode: 'center'
    }
});
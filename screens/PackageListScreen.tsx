import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ActivityIndicator, ListView, StyleSheet, Text, TouchableOpacity, View, RefreshControl } from 'react-native';
import { token, hasNegativeBalance } from '../constants/API';
import Colors from '../constants/Colors';
import Package from '../types/Package';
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
        const endpoint = "https://baramiwarehouse.com/UserApiController/packages";
        const body = new FormData();
        const TOKEN = await token();
        body.append("TOKEN", TOKEN);
        console.log(TOKEN)
        let r: Package[] = await fetch(endpoint, {
            body,
            method: "post"
        })
            .then(r => {
                this.setState({ refreshing: false })
                return r.json()
            })
        return r
    }
    componentDidMount() {
        return this.getPackages()
            .then(responseJson => {
                let ds = new ListView.DataSource({
                    rowHasChanged: (r1, r2) => r1 !== r2,
                });
                if (Array.isArray(responseJson)) {
                    responseJson.sort((a, b) => new Date(b.last_edit) - new Date(a.last_edit))
                }
                this.setState({
                    isLoading: false,
                    dataSource: ds.cloneWithRows(responseJson),
                });
            })
            .catch(error => {
                console.error(error);
            });
    }

    goToDetails(pkg: Package) {
        console.log(pkg)
        this.props.navigation.navigate("PackageScreen", {
            pkg
        })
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
                    <ListView
                        refreshControl={
                            <RefreshControl
                                //refresh control used for the Pull to Refresh
                                refreshing={this.state.refreshing}
                                onRefresh={this.getPackages.bind(this)}
                            />
                        }
                        dataSource={this.state.dataSource}
                        renderRow={(pkg: Package) => (
                            <TouchableOpacity
                                activeOpacity={0.6}
                                onPress={() => this.goToDetails(pkg)}
                                style={styles.listItem}>
                                <View style={styles.statusView}>
                                    <View style={[styles.statusIconContainer, styles.center]}>
                                        <Ionicons style={styles.statusIcon} name="ios-barcode" />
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
                                    <Text style={hasNegativeBalance(pkg)
                                        ? styles.negativeBalanceText
                                        : styles.positiveBalanceText
                                    }>
                                        {pkg.tracking_balance}
                                    </Text>
                                </View>
                                <View style={[styles.center, { width: 50 }]}>
                                    <Ionicons size={30} color="#C6CCD1" name="ios-arrow-forward" />
                                </View>
                            </TouchableOpacity>
                        )}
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
        color: "red"
    },
    positiveBalanceText: {
        color: "green"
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
        backgroundColor: Colors.tintColor,
        borderRadius: 50,
    },
    statusIcon: {
        color: "white",
        fontSize: 30
    }
});
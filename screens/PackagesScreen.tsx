import React from 'react';
import { ActivityIndicator, AsyncStorage, ListView, Platform, StyleSheet, Text, View } from 'react-native';

interface Package {
    "ID": string;
    "last_edit": string;
    "year": string;
    "make": string;
    "model": string;
    "cargo_type": string;
    "trackingnumber": string;
    "ProdDesc": string;
    "ProdFrom": string;
    "ProdCat": string;
    "DecTime": string;
    "problem": string;
    "tracking_balance": string;
    "LOCATION": string;
    "DISCOUNT": string;
    "STATUS": string;
    "CHARGES": string;
}

export default class PackagesScreen extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            isLoading: true,
        };
    }
    getPackages = async () => {
        const endpoint = "https://baramiwarehouse.com/UserApiController/packages";
        const body = new FormData();
        const TOKEN = JSON.parse(await AsyncStorage.getItem("userInfo")).TOKEN;
        body.append("TOKEN", TOKEN);
        let r: Package[] = await fetch(endpoint, {
            body,
            method: "post"
        })
            .then(r => r.json())
        return r
    }
    componentDidMount() {
        return this.getPackages()
            .then(responseJson => {
                let ds = new ListView.DataSource({
                    rowHasChanged: (r1, r2) => r1 !== r2,
                });
                responseJson.sort((a, b) => new Date(b.last_edit) - new Date(a.last_edit))
                this.setState({
                    isLoading: false,
                    dataSource: ds.cloneWithRows(responseJson),
                });
            })
            .catch(error => {
                console.error(error);
            });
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
                        dataSource={this.state.dataSource}
                        renderRow={(pkg: Package) => (
                            <View
                                style={styles.listItem}>
                                <Text style={styles.textViewContainerHeading}>
                                    {pkg.trackingnumber + ' | '}
                                    <Text style={+pkg.tracking_balance >= 0
                                        ?
                                        styles.positiveBalanceText
                                        :
                                        styles.negativeBalanceText
                                        }>
                                        {pkg.tracking_balance}
                                    </Text>
                                </Text>
                                <View style={{ display: "flex", flexDirection: "row" }}>
                                    <Text style={styles.textViewContainer}>{pkg.LOCATION}</Text>
                                    <Text style={styles.statusText}>{pkg.STATUS}</Text>
                                </View>
                            </View>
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
        paddingTop: Platform.OS === 'ios' ? 20 : 30,
        backgroundColor: '#ffffff',
        padding: 5,
        justifyContent: "center"
    },
    listItem: {
        flex: 1,
        flexDirection: 'column',
        paddingTop: 16,
        paddingBottom: 16,
        marginHorizontal: 10,
        paddingHorizontal: 5,
        borderWidth: 0.1,
        marginVertical: 10,
        borderRadius: 10,
        borderColor:"gray"
    },
    textViewContainerHeading: {
        paddingLeft: 10,
        paddingRight: 10,
        fontSize: 20,
        color: '#000000',
        fontWeight: 'bold',
    },
    textViewContainer: {
        paddingLeft: 10,
        paddingRight: 10,
    },
    statusText: {
        marginLeft: "auto"
    },
    negativeBalanceText: {
        color: "red"
    },
    positiveBalanceText: {
        color: "green"
    }
});
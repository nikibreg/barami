import React from "react";
import { StyleSheet, View } from "react-native";
import MapView, { Marker } from "react-native-maps";
var markers = [
    {
        latlng: {
            latitude: 41.622733,
            longitude: 41.622557,
        },
        title: 'blabla',
        subtitle: '1234 Foo Drive'
    }
];
export default function Map(props) {
    return (
        <View style={styles.container}>
            <MapView    
                key='5uxzw0c56bl368163'
                style={styles.mapView}
                initialRegion={{
                    latitude: 41.622733,
                    longitude: 41.622557,
                    latitudeDelta: 0.0922,
                    longitudeDelta: 0.0421,
                }}
                followsUserLocation={true}
            >
                {
                    markers.map((marker, i) => (
                        <Marker
                            key={i}
                            coordinate={marker.latlng}
                            title={marker.title}
                            description={marker.title}
                        />
                    ))
                }
            </MapView>
            {props.children}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        display: "flex",
        flex: 1,
    },
    mapView: {
        flex: 1
    }
})
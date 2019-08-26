import React, { useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import MapView, { Marker } from "react-native-maps";

const deltas = {
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
}

export default function PackageScreenMap(props) {
    const { marker, onRegionChangeComplete } = props
    const [ region, setRegion ] = useState();
    const hasMarker = (marker.latitude && marker.longitude)
    if (!region) {
        window.navigator.geolocation.getCurrentPosition((position) => {
            if (!hasMarker) {
                setRegion(position.coords)
            } else {
                setRegion(marker)
            }
        })
    }
    return (
        <View style={styles.container}>
            {
                region
                    ?
                    (
                        <MapView
                            key='5uxzw0c56bl368163'
                            style={styles.mapView}
                            showsUserLocation={true}
                            onRegionChangeComplete={onRegionChangeComplete}
                            region={{
                                ...region,
                                ...deltas
                            }}
                        >
                            {
                                hasMarker
                                    ?
                                    (
                                        <Marker
                                            image={require('../assets/images/marker.png')}
                                            coordinate={marker}
                                            title={marker.title}
                                            description={marker.title}
                                        />
                                    )
                                    :
                                    null

                            }
                        </MapView>

                    )
                    :
                    (
                        <ActivityIndicator />
                    )
            }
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
        flex: 1,
        display: 'flex',
        alignItems: 'center'
    }
})
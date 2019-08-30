import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import MapView, { Marker } from "react-native-maps";
import _ from "lodash";
const deltas = {
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
}

export default function PackageScreenMap(props) {
    const { marker, onRegionChangeComplete, initialRegion, selectedPrediction, onRegionChange } = props
    const hasMarker = (marker.latitude && marker.longitude)
    console.log('initialRegion', initialRegion)
    return (
        <View style={styles.container}>
            <View style={styles.mapView}>
                {
                    (
                        <MapView
                            key='5uxzw0c56bl368163'
                            style={styles.mapView}
                            showsUserLocation={true}
                            onRegionChange={onRegionChange}
                            onRegionChangeComplete={onRegionChangeComplete}
                            region={
                                selectedPrediction && {
                                    ...selectedPrediction,
                                    ...deltas
                                }}
                            initialRegion={{
                                ...initialRegion,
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
                }
            </View>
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
        justifyContent: 'center'
    }
})
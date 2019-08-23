import React from "react";
import { StyleSheet, View } from "react-native";
import MapView from "react-native-maps";

export default function MapScreen(){
    return (
        <MapView 
            key='5uxzw0c56bl368163'
            style={styles.mapView}
            showsUserLocation
            ></MapView>
    )
}

const styles = StyleSheet.create({
    mapView: {
        flex: 1
    }
})
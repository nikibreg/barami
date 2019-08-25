import React from "react";
import { StyleSheet, View } from "react-native";
import MapView, { Marker } from "react-native-maps";

export default function Map(props) {
    let myLocation = {};
    const { markers } = props
    const hasNoMarker = !(markers[0].latitude && markers[0].longitude)
    window.navigator.geolocation.watchPosition((position)=>{
        myLocation = position
    })
    return (
        <View style={styles.container}>
            <MapView    
                key='5uxzw0c56bl368163'
                style={styles.mapView}
                showsUserLocation={true}
                followsUserLocation={hasNoMarker}
                initialRegion={{
                    ...markers[0],
                    ...{
                        latitudeDelta: 0.01,
                        longitudeDelta: 0.01,
                    }
                }}
            >
                {
                    markers.map((marker, i) => (
                        <Marker
                            image={require('../assets/images/marker.png')}
                            key={i} 
                            coordinate={marker}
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
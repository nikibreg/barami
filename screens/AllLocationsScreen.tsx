import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { getPackages } from '../constants/API';

const deltas = {
    latitudeDelta: 0.1,
    longitudeDelta: 0.1,
}

export default function AllLocationsScreen(props) {
    const [region, setRegion] = useState();
    const [markers, setMarkers] = useState();

    if (!region) {
        navigator.geolocation.getCurrentPosition(position => setRegion(position.coords))
    }

    if (!markers) {
        getPackages()
            .then(packages => {
                let markers = packages
                .filter(pkg=>pkg.LAT && pkg.LONG)
                .map(pkg => {
                    let marker = {
                        coordinate: {
                            latitude: +pkg.LAT,
                            longitude: +pkg.LONG,
                            ...deltas
                        },
                        title: pkg.LOCATION,
                        description: pkg.STATUS ? pkg.STATUS : pkg.cargo_type
                    }
                    return marker
                })
                setMarkers(markers)
            })
    }

    const renderMarkers = () => {
        return markers.map((marker, i)=>(
            <Marker key={i} {...marker}/>
        ))
    }

    return (
        <MapView style={styles.mapView} key='5uxzw0c56bl368163'
            showsUserLocation={true}
            followsUserLocation={true}
            region={region ? {
                ...region,
                ...deltas
            } : null}
        >
            {
                markers ? renderMarkers() : null
            }
        </MapView>
    )
}

const styles = StyleSheet.create({
    mapView: {
        flex: 1
    }
})
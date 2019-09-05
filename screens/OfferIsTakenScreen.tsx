import React from 'react';
import { StyleSheet, View, TouchableOpacity, Text, SafeAreaView } from "react-native";
import EmptyList from "../components/EmptyList";
import Layout from '../constants/Layout';
import Colors from '../constants/Colors';

export default function OfferIsTakenScreen(props) {

    return (
        <SafeAreaView
            style={{ flex: 1 }}>
            <EmptyList
                text='Offer has already been taken!'
                source={require('../assets/images/illustrations/offer-taken.png')}
            />
            <TouchableOpacity
                style={styles.chooseLocationButton}
                onPress={
                    props.navigation.goBack
                }>
                <Text style={styles.chooseLocationButtonText}>OK</Text>
            </TouchableOpacity>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    chooseLocationButton: {
        zIndex: 1,
        width: '90%',
        left: Layout.window.width * 0.1 / 2,
        position: 'absolute',
        bottom: 0,
        backgroundColor: Colors.tintColor,
        height: 50,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        marginVertical: 10,
    },
    chooseLocationButtonText: {
        color: "white",
        fontSize: 18,
        fontFamily: 'lowercase',
        textTransform: 'uppercase'
    }
})
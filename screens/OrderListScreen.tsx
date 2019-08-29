import React from 'react';
import { View, StyleSheet, ListView, ScrollView } from "react-native";

export default function OrderListScreen(props){
    return (
        <ScrollView style={styles.container}>
            <View style={styles.orderView}>

            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        
    },
    orderView: {
        borderColor: 'gray',
        borderStyle: 'dashed',
        borderWidth: 1,
        minHeight: 50,
        flex: 1,
        width: '100%',
    }
})
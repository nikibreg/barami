import React from 'react'
import { ImageBackground, StyleSheet, Text } from "react-native";
import Layout from "../constants/Layout";

export default function EmptyList(props) {

    return (

        <ImageBackground
            imageStyle={styles.emptyListImage}
            style={styles.emptyListView}
            source={props.source}
        >
            <Text style={styles.emptyListText}>
                {props.text}
            </Text>
        </ImageBackground>
    )
}

const styles = StyleSheet.create({
    emptyListView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: Layout.window.width / 4,
        marginVertical: Layout.window.width / 2,
        display: 'flex',
        opacity: 0.5,
        width: Layout.window.width / 2,
        height: Layout.window.width / 2 + 45,
        flexDirection: 'row',
        

    },
    emptyListImage: {
        // marginBottom: -45
        // width: Layout.window.width / 2,
        height: Layout.window.width / 2,
    },
    emptyListText: {
        // flex: 1,
        fontSize: 15,
        lineHeight: 15,
        textAlign: 'center',
        alignSelf:'flex-end',
        fontFamily: 'lowercase',
        textTransform: 'uppercase',
    },
})
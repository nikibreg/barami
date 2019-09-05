import React, { useState } from 'react';
import { Button, Modal, StyleSheet, Text, View } from "react-native";
import Layout from '../constants/Layout';

export default function StyledModal(props) {
    const [modalVisible, setModalVisibility] = useState(true);

    return (
        <Modal
            animationType={"fade"}
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => { console.log("Modal has been closed.") }}>
            {/*All views of Modal*/}
            <View style={styles.modal}>
                <View style={styles.modalWrap}>
                    <Text style={styles.text}>{modalVisible.valueOf()}</Text>
                    <Button title="Click To Close Modal" onPress={() => {
                        setModalVisibility(!modalVisible)
                    }} />
                </View>
            </View>
        </Modal>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#ecf0f1',
    },
    modal: {
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
        backgroundColor: '#00000050'
    },
    modalWrap: {
        display:'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        width: Layout.window.width / 2,
        height: Layout.window.width / 2,
        backgroundColor: 'white'
    },
    text: {
        color: '#3f2949',
        marginTop: 10
    }
})
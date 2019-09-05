import React, { useState } from 'react'
import { Modal, Alert, View, StyleSheet, Text } from "react-native";
import EmptyList from './EmptyList';
import { TouchableOpacity } from 'react-native-gesture-handler';

export default function StyledModal(props) {
    const [modalVisible, setModalVisibility] = useState(true);

    return (
        <Modal
            animationType="slide"
            transparent={false}
            visible={modalVisible}
            onRequestClose={() => {
                Alert.alert('Modal has been closed.');
            }}>
            <View style={{ marginTop: 22 }}>
                <EmptyList
                    text="Paid in full!"
                    source={require('../assets/images/illustrations/no-offers.png')} />
                <TouchableOpacity style={styles.button}>
                    <Text style={styles.buttonText}>
                        OK
                    </Text>
                </TouchableOpacity>
            </View>
        </Modal>
    )
}

const styles = StyleSheet.create({
    button: {

    }
})
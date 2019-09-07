import React, { useState } from 'react';
import { Button, Modal, StyleSheet, Text, View, TouchableOpacity } from "react-native";
import Layout from '../constants/Layout';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../constants/Colors';

export default function StyledModal(props) {
    const { text, modalType, ok, cancel } = props;

    const [modalVisible, setModalVisibility] = useState(true);

    const close = () => {
        setModalVisibility(false)
        if(cancel){
            cancel()
        }
    } 

    const renderIcon = () => {
        let color, name;
        if (modalType === 'warn') {
            color = 'gold'
            name = 'ios-warning'
        }
        if (modalType === 'success') {
            color = 'green'
            name = 'ios-checkmark'
        }
        if (modalType === 'reject') {
            color = 'darkred'
            name = 'ios-close'
        }
        return <Ionicons size={150} style={styles.icon} {...{ color, name }} />

    }

    return (
        <Modal
            animationType={"fade"}
            transparent={true}
            visible={modalVisible}>

            <View
                style={styles.modal}
                onTouchEnd={close}>
                    
                <View style={styles.modalWrap}>
                    {
                        renderIcon()
                    }
                    <Text style={styles.text}>
                        {text}
                    </Text>

                    <View style={styles.buttonsView}>

                        <TouchableOpacity style={styles.cancelButton}>
                            <Text onPress={close} style={[styles.buttonText, styles.cancelButtonText]}>
                                Cancel
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={ok} style={styles.okButton}>
                            <Text style={[styles.buttonText, styles.okButtonText]}>
                                OK
                            </Text>
                        </TouchableOpacity>
                    </View>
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
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        width: Layout.window.width / 1.5,
        height: Layout.window.width / 1.5,
        backgroundColor: 'white',
        textAlignVertical: 'center',
        textAlign: 'center',
    },
    text: {
        color: '#3f2949',
        flex: 1
    },
    buttonsView: {
        width: '100%',
        height: 50,
        display: 'flex',
        flexDirection: 'row'
    },
    okButton: {
        flex: 1,
        color: 'white'
    },
    cancelButton: {
        flex: 1,
    },
    cancelButtonText: {
        color: Colors.tintColor,
    },
    okButtonText: {
        backgroundColor: Colors.tintColor,
    },
    buttonText: {
        flex: 1,
        textAlign: 'center',
        textAlignVertical: 'center',
        color: 'white',
        fontFamily: 'lowercase',
        justifyContent: 'center',
        alignItems: 'center',
        lineHeight: 50
    },
    icon: {
        flex: 3,
        textAlignVertical: 'center'
    }
})
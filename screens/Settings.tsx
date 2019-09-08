import React from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import { SettingsData, SettingsScreen as RNSS } from "react-native-settings-screen";
import { logout } from '../constants/API';
import { Linking } from 'expo';
const { version } = require('../app.json').expo

const data: SettingsData = [
    {
        type: 'SECTION',
        header: 'Preferences'.toUpperCase(),
        rows: [
            {
                title: 'Language',
                renderAccessory: () => (
                    <Text style={{ color: '#999', marginRight: 6, fontSize: 18 }}>
                        English
                    </Text>),
                showDisclosureIndicator: true,
            },
        ],
    },
    {
        type: 'SECTION',
        header: 'Contact'.toUpperCase(),
        rows: [
            {
                title: 'Facebook',
                onPress: () => {
                    Linking.canOpenURL("fb://facewebmodal/f?href=https://www.facebook.com/BaramiLogistics").then(supported => {
                        if (supported) {
                            return Linking.openURL("fb://facewebmodal/f?href=https://www.facebook.com/BaramiLogistics");
                        } else {
                            return Linking.openURL("https://www.facebook.com/BaramiLogistics");
                        }
                    })

                },
                showDisclosureIndicator: true,
            },
            {
                title: 'Website',
                onPress: () => Linking.openURL('https://www.baramiglobal.com'),
                showDisclosureIndicator: true,
            },
        ],
        footer:
            'Give us feedback',
    },
    {
        type: 'SECTION',
        header: 'Account'.toUpperCase(),
        rows: [
            {
                title: 'Log out',
                onPress: () => logout(),
                showDisclosureIndicator: true,
                titleStyle: {
                    color: 'red',
                },
            },
        ],
    },
    {
        type: 'CUSTOM_VIEW',
        render: () => (
            <Text
                onPress={
                    () => {
                        Linking.canOpenURL("fb://facewebmodal/f?href=https://www.facebook.com/nikibreg").then(supported => {
                            if (supported) {
                                return Linking.openURL("fb://facewebmodal/f?href=https://www.facebook.com/nikibreg");
                            } else {
                                return Linking.openURL("https://www.facebook.com/nikibreg");
                            }
                        })

                    }
                }
                style={{
                    alignSelf: 'center',
                    justifyContent: 'center',
                    fontSize: 18,
                    color: '#999',
                    marginBottom: 40,
                    marginTop: -30,
                    fontFamily: 'lowercase',
                    flex: 1,
                    textAlign: 'center'
                }}
            >
                App made with ❤️ by {<Text style={{ color: 'blue' }}>Niki Bregvadze</Text>}
                {"\n"}
                v{version}
            </Text>
        ),
    },
]
export default class SettingsScreen extends React.Component {
    render() {
        return (
            <RNSS

                data={data}
            />
        )
    }
}

const styles = StyleSheet.create({

})
import { Ionicons } from '@expo/vector-icons';
import { AppLoading } from 'expo';
import * as Font from 'expo-font';
import React, { useState } from 'react';
import { Platform, StatusBar, StyleSheet, View } from 'react-native';
import { isTrue, userInfo } from './constants/API';
import NavigationService from './constants/NavigationService';
import sendLocation from './constants/sendLocationAndSaveOrders';
import AppNavigator from './navigation/AppNavigator';

export default function App(props) {
  const [isLoadingComplete, setLoadingComplete] = useState(false);

  if (!isLoadingComplete && !props.skipLoadingScreen) {
    return (
      <AppLoading
        startAsync={loadResourcesAsync}
        onError={handleLoadingError}
        onFinish={() => handleFinishLoading(setLoadingComplete)}
      />
    );
  } else {
    return (
      <View style={styles.container}>
        {Platform.OS === 'ios' && <StatusBar barStyle="dark-content" />}
        {Platform.OS === 'android' && <StatusBar barStyle="dark-content" />}
        <AppNavigator
          ref={navigatorRef => {
            NavigationService.setTopLevelNavigator(navigatorRef);
          }
          } />
      </View>
    );
  }
}

async function loadResourcesAsync() {
  await Promise.all([
    // Asset.loadAsync([
    //   require('./assets/images/robot-dev.png'),
    //   require('./assets/images/robot-prod.png'),
    // ]),
    Font.loadAsync({
      // This is the font that we are using for our tab bar
      ...Ionicons.font,
      // We include SpaceMono because we use it in HomeScreen.js. Feel free to
      // remove this if you are not using it in your app
      'space-mono': require('./assets/fonts/SpaceMono-Regular.ttf'),
      'caps': require('./assets/fonts/caps.ttf'),
      'lowercase': require('./assets/fonts/lowercase.ttf'),
    }),
  ]);
}

function handleLoadingError(error) {
  // In this case, you might want to report the error to your error reporting
  // service, for example Sentry
  console.warn(error);
}

function handleFinishLoading(setLoadingComplete) {
  setLoadingComplete(true);
}

const constantMock = window.fetch;
window.fetch = function (u) {
  if (!u.includes('logs')) {
    console.log('just fetched', u)
  }
  return constantMock.apply(this, arguments)
}

console.disableYellowBox = true;

const sendLocationAsDriver = () => {
  userInfo()
    .then(userString => {
      if (userString) {
        const user = JSON.parse(userString);
        const { TOKEN } = user
        if (TOKEN && isTrue(user.DRIVER)) {
          sendLocation()
        }
      }
    })
}

setInterval(sendLocationAsDriver, 12 * 1000)

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});

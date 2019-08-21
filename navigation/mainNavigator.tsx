import React from 'react';
import { Platform, View } from 'react-native';
import { createDrawerNavigator, createStackNavigator } from 'react-navigation';
import SideMenu from '../components/SideMenu';
import AuthLoadingScreen from '../screens/AuthLoadingScreen';
import LoginScreen from '../screens/LoginScreen';
import MapScreen from '../screens/MapScreen';

const config = Platform.select({
  web: { headerMode: 'screen' },
  default: {},
});

const MapStack = createStackNavigator(
  {
    MapScreen,
  },
  {
    // ...config,
    navigationOptions: ({ navigation }) => ({
      title: 'Schedules',  // Title to appear in status bar
      header: (<View style={{ backgroundColor: "red", flex: 1 }}>aaa</View>),
      headerStyle: {flex: 1, backgroundColor: "red"},
      headerLeftContainerStyle: {flex:1, backgroundColor: "red"},
      headerTintColor:"red",
      headerLeft: (<View style={{ backgroundColor: "red", flex: 1 }}>aaa</View>),
    })
  }
);

// MapStack.path = '';

const HomeNavigator = createDrawerNavigator({
  MapStack,
}, {
    contentComponent: SideMenu as any,
  })

const AuthStack = createStackNavigator(
  {
    Login: LoginScreen,
  },
  config
);

const mainStack = createStackNavigator({
  AuthLoading: AuthLoadingScreen,
  App: HomeNavigator,
  Auth: AuthStack
}, {
    headerMode: "none"
  });

// mainStack.path = ''; 

export default mainStack;

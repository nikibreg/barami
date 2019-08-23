import React from 'react';
import { Platform, View } from 'react-native';
import { createDrawerNavigator, createStackNavigator, DrawerActions } from 'react-navigation';
import SideMenu from '../components/SideMenu';
import AuthLoadingScreen from '../screens/AuthLoadingScreen';
import LoginScreen from '../screens/LoginScreen';
import MapScreen from '../screens/MapScreen';
import { Ionicons } from '@expo/vector-icons';
import PackagesScreen from '../screens/PackagesScreen'
const config = Platform.select({
  web: { headerMode: 'screen' },
  default: {},
});

const drawerNavigationOptions = ({ navigation }) => ({
  headerLeft: (<Ionicons onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())} name={"ios-menu"} size={30} />),
  headerLeftContainerStyle: {
    paddingHorizontal: 25
  },
  headerStyle: {
    height: 50
  }
})


const MapStack = createStackNavigator(
  {
    MapScreen,
  },
  {
    defaultNavigationOptions: drawerNavigationOptions
  }
);

const PackagesStack = createStackNavigator(
  {
    PackagesScreen
  },
  {
    defaultNavigationOptions: drawerNavigationOptions
  }
)
// MapStack.path = '';

const HomeNavigator = createDrawerNavigator({
  PackagesStack,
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

import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Platform } from 'react-native';
import { createStackNavigator } from 'react-navigation';
import SideMenu from '../components/SideMenu';
import AuthLoadingScreen from '../screens/AuthLoadingScreen';
import LoginScreen from '../screens/LoginScreen';
import PackageListScreen from '../screens/PackageListScreen';
import PackageScreen from '../screens/PackageScreen';
import AllLocationsScreen from '../screens/AllLocationsScreen';
import DeliveryTariffScreen from '../screens/DeliveryTariffScreen'
import OrderListScreen from '../screens/OrderListScreen'
import { createDrawerNavigator, DrawerActions } from 'react-navigation-drawer';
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
    height: 50,
    fontFamily: "lowercase",
    textTransform: 'uppercase'
  },
  headerTitleStyle: {
    fontFamily: "lowercase",
    textTransform: 'uppercase',
    fontWeight: "normal"
  },
})

PackageListScreen.navigationOptions = {
  title: 'Active Parcels',
};

PackageScreen.navigationOptions = {
  title: 'Parcel',
};

AllLocationsScreen.navigationOptions = {
  title: 'All Locations',
};

OrderListScreen.navigationOptions = {
  title: 'My Orders',
};

const HomeStack = createStackNavigator(
  {
    PackageListScreen,
    PackageScreen,
    AllLocationsScreen,
    OrderListScreen,
    DeliveryTariffScreen,
  },
  {
    defaultNavigationOptions: drawerNavigationOptions,
  }
)

const HomeNavigator = createDrawerNavigator({
  HomeStack
}, {
    contentComponent: SideMenu as any,
    drawerType: "back"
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

export default mainStack;

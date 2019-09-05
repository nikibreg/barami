import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, Platform, TouchableOpacity } from 'react-native';
import { createStackNavigator } from 'react-navigation';
import { createDrawerNavigator, DrawerActions } from 'react-navigation-drawer';
import SideMenu from '../components/SideMenu';
import AllLocationsScreen from '../screens/AllLocationsScreen';
import AuthLoadingScreen from '../screens/AuthLoadingScreen';
import DeliveryTariffScreen from '../screens/DeliveryTariffScreen';
import LoginScreen from '../screens/LoginScreen';
import OfferScreen from '../screens/OfferScreen';
import OrderListScreen from '../screens/OrderListScreen';
import OrderScreen from '../screens/OrderScreen';
import PackageListScreen from '../screens/PackageListScreen';
import PackageScreen from '../screens/PackageScreen';
import OfferListScreen from '../screens/OfferListScreen'
import OfferIsTakenScreen from '../screens/OfferIsTakenScreen';

const config = Platform.select({
  web: { headerMode: 'screen' },
  default: {},
});

const drawerNavigationOptions = ({ navigation }) => ({
  headerLeft: ((a) => {
    const mainScreens = ["AllLocationsScreen", "PackageListScreen", "OrderListScreen", "OfferListScreen"]
    const { routeName } = a.scene.route

    if (mainScreens.includes(routeName)) {
      return (
        <TouchableOpacity style={{ height: 30, width: 30 }} onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}>
          <Image source={require('../assets/images/menu-icon.png')} width={30} height={30} />
        </TouchableOpacity>
      )
    } else {
      return <Ionicons size={30} onPress={() => navigation.goBack()} name="ios-arrow-back" />
    }

  }),
  headerLeftContainerStyle: {
    paddingHorizontal: 20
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
  title: 'Active Packages',
};

PackageScreen.navigationOptions = {
  title: 'Package',
};

AllLocationsScreen.navigationOptions = {
  title: 'All Locations',
};

OrderListScreen.navigationOptions = {
  title: 'My Orders',
};

OrderScreen.navigationOptions = {
  title: 'Order',
};

OfferScreen.navigationOptions = {
  title: 'Offer'
}

OfferListScreen.navigationOptions = {
  title: 'My Offers'
}

const HomeStack = createStackNavigator(
  {
    PackageListScreen,
    PackageScreen,
    OfferListScreen,
    OfferScreen,
    OfferIsTakenScreen,
    OrderListScreen,
    OrderScreen,
    AllLocationsScreen,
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

import React, { useState } from 'react';
import { ImageBackground, KeyboardAvoidingView, StyleSheet, Text, TextInput, TouchableOpacity, View, AsyncStorage, Animated, Easing } from 'react-native';
import colors from "../constants/Colors";
import layout from "../constants/Layout";
import { isTrue } from "../constants/API"
import { StackActions, NavigationActions } from 'react-navigation';
import { Ionicons } from '@expo/vector-icons';

interface IApiResponse {
  "DRIVER": string,
  "EMAIL": string,
  "NAME": string,
  "ROOM_ID": string,
  "TOKEN": string,
  "USER_ID": string,
  "error": string,
}
const AnimatedKeyboardAvoidingView = Animated.createAnimatedComponent(KeyboardAvoidingView);

export default class LoginScreen extends React.Component {
  animatedValues = {
    translateX: null,
    borderColor: null
  }
  state = { valid: false };
  form;
  secureTextEntry = true;
  constructor(props) {
    super(props);
    this.animatedValues.borderColor = new Animated.Value(0)
    this.animatedValues.translateX = new Animated.Value(0)
    this.form = {
      EMAIL: "",
      PASSWORD: ""
    }
  }

  async login() {
    const formData = new FormData()
    for (let key in this.form) {
      formData.append(key, this.form[key])
    }
    const r: IApiResponse = await fetch("https://baramiwarehouse.com/login/login_api_app", {
      body: formData,
      method: "POST"
    })
      .then(r => r.json());

    if (!isTrue(r.error as any)) {
      console.log(r)
      this.saveUser(r, () => {
        const resetAction = StackActions.reset({
          index: 0,
          actions: [
            NavigationActions.navigate({ routeName: 'App' })
          ]
        })
        this.props.navigation.dispatch(resetAction);
      })
    } else {
      this.handleError()
    }
  }


  onChangeText(prop: "EMAIL" | "PASSWORD", text) {
    this.form[prop] = text;
    if (!Object.values(this.form).includes("")) {
      this.setState({ valid: true })
    } else {
      this.setState({ valid: false })
      console.log(Object.values(this.form))
    }

  }

  saveUser(r: IApiResponse, callback) {
    AsyncStorage.setItem('userInfo', JSON.stringify(r), async () => {
      callback();
    });
  }

  handleError() {
    console.log("error")
    this.onChangeText("PASSWORD", "")
    this.errorAnimation(this.animatedValues.translateX, true);
    this.errorAnimation(this.animatedValues.borderColor, false);
  }

  errorAnimation(animatedValue, useNativeDriver) {
    // Animation consists of a sequence of steps
    Animated.sequence([
      Animated.timing(animatedValue, { toValue: 1.0, duration: 200, easing: Easing.quad, useNativeDriver }),
      Animated.timing(animatedValue, { toValue: 0, duration: 200, easing: Easing.quad, useNativeDriver }),
    ]).start()
  }

  toggleSecureTextEntry() {
    this.secureTextEntry = !this.secureTextEntry
    // change, so it applies
    this.onChangeText("PASSWORD", this.form.PASSWORD)
  }

  render = () => (
    <View style={styles.container}>
      <ImageBackground
        source={require('../assets/images/login-background.jpg')}
        style={styles.topImageContainer}
        imageStyle={styles.topImage}>
        <View style={styles.topImageCurvedOverlay}>
        </View>
      </ImageBackground>
      <ImageBackground
        imageStyle={styles.logo}
        style={styles.logoContainer}
        source={require("../assets/images/logo-blue.png")}>
      </ImageBackground>
      <AnimatedKeyboardAvoidingView
        enabled
        behavior="padding"
        style={[styles.loginContainer, styles.center,
        {
          transform: [{
            translateY: this.animatedValues.translateX.interpolate({
              inputRange: [-1, 1],
              outputRange: [30, -30]
            })
          }]
        }
        ]}>

        <Animated.View
          style={[styles.inputsContainer, {
            borderColor: this.animatedValues.borderColor.interpolate({
              inputRange: [0, 1],
              outputRange: ["rgb(246, 248, 250)", "rgb(255, 0, 0)"]
            })
          }]}>
          <View style={[styles.inputContainer, styles.emailInput]}>
            <Ionicons name="ios-person" color={"#C4C4C9"} size={25} />
            <TextInput
              placeholder={"ელ. ფოსტა"}
              textContentType="emailAddress"
              value={this.form.EMAIL}
              style={styles.input}
              onChangeText={(e) => this.onChangeText("EMAIL", e)}
            ></TextInput>
          </View>
          <View style={[styles.inputContainer, styles.passwordInput]}>
            <Ionicons name="ios-lock" color={"#C4C4C9"} size={25} />
            <TextInput
              placeholder={"პაროლი"}
              secureTextEntry={this.secureTextEntry}
              textContentType="password"
              value={this.form.PASSWORD}
              style={styles.input}
              onChangeText={(e) => this.onChangeText("PASSWORD", e)}
            ></TextInput>
            <View style={{ marginLeft: "auto" }}>
              <Ionicons name="ios-eye" onPress={() => this.toggleSecureTextEntry()} color={"#C4C4C9"} size={25} />
            </View>
          </View>
        </Animated.View>
        <TouchableOpacity
          style={[styles.button,
          !this.state.valid && styles.disabledButton]}
          onPress={() => this.login()}
          disabled={!this.state.valid}>
          <Text style={[styles.buttonText, styles.enabledButtonText]}>
            შესვლა
          </Text>
        </TouchableOpacity>
        <Text style={styles.forgotPassword}>
          დაგავიწყდა პაროლი?
        </Text>
      </AnimatedKeyboardAvoidingView>

    </View>
  );
  static navigationOptions: { header: any; };
}

LoginScreen.navigationOptions = {
  header: null,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  topImageContainer: {
    height: "40%",
    flex: 1,
    flexDirection: "column",
    alignItems: "flex-end",
    justifyContent: "center",
    overflow: "hidden"
  },
  topImage: {
    height: "100%"
  },
  topImageCurvedOverlay: {
    height: layout.window.width,
    width: "100%",
    borderRadius: layout.window.height / 2,
    backgroundColor: "#FFFFFF",
    transform: [{ translateY: layout.window.height / 3 }, { scale: 2 }],
    top: '80%',
    zIndex: 1
  },
  header: {
    fontSize: 25,
    fontWeight: "bold",
  },
  center: { justifyContent: "center", alignItems: "center" },
  loginContainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    width: layout.window.width - 80,
    alignSelf: "center"
  },
  logoContainer: {
    width: "100%",
    height: 100,
    marginBottom: 50,

  },
  logo: {
    resizeMode: "contain"
  },
  inputsContainer: {
    width: "100%",
    display: "flex",
    borderWidth: 2,
    backgroundColor: "transparent",
    height: 100,
    borderRadius: 10
  },
  inputContainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderBottomColor: "#f6f8fa",
    borderBottomWidth: 2,
    paddingHorizontal: 10,
    borderRadius: 10,
    borderTopLeftRadius: 10,
    flexDirection: "row",
    alignItems: "center"
  },
  input: {
    fontSize: 18,
    marginLeft: 10,
    fontFamily: 'geocaps'
  },
  emailInput: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    borderBottomEndRadius: 0,
    borderBottomStartRadius: 0
  },
  passwordInput: {
    borderBottomWidth: 0,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    borderTopEndRadius: 0,
    borderTopStartRadius: 0

  },
  button: {
    marginVertical: 20,
    width: "100%",
    backgroundColor: colors.tintColor,
    height: 50,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  disabledButton: {
    opacity: 0.5
  },
  buttonText: {
    fontSize: 18,
    fontFamily: 'geocaps'
  },
  enabledButtonText: {
    color: "#FFFFFF"
  },
  disabledButtonText: {
    color: "#f6f8fa"
  },
  forgotPassword: {
    color: "#C4C4C9",
    fontFamily: 'geocaps'
  }


});

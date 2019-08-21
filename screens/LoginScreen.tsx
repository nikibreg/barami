import React, { useState } from 'react';
import { ImageBackground, KeyboardAvoidingView, StyleSheet, Text, TextInput, TouchableOpacity, View, AsyncStorage } from 'react-native';
import colors from "../constants/Colors";
import layout from "../constants/Layout";
import { isTrue } from "../constants/API"
import { StackActions, NavigationActions } from 'react-navigation';

interface IApiResponse {
  "DRIVER": string,
  "EMAIL": string,
  "NAME": string,
  "ROOM_ID": string,
  "TOKEN": string,
  "USER_ID": string,
  "error": string,
}

export default class LoginScreen extends React.Component {
  state = { valid: false }
  form = {
    EMAIL: "",
    PASSWORD: ""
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
    AsyncStorage.multiSet([['userToken', r.TOKEN], ['userInfo', JSON.stringify(r)]], async () => {
      callback();
    });
  }

  handleError() {
    console.log("error")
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
      <KeyboardAvoidingView style={styles.loginContainer}
        enabled
        behavior="padding">
        <View style={styles.inputsContainer}>
          <TextInput style={styles.input}
            placeholder={"ელ. ფოსტა"}
            textContentType="emailAddress"
            onChangeText={(e) => this.onChangeText("EMAIL", e)}
          ></TextInput>
          <TextInput style={[styles.input, styles.noBorder]}
            placeholder={"პაროლი"}
            textContentType="password"
            secureTextEntry
            onChangeText={(e) => this.onChangeText("PASSWORD", e)}
          ></TextInput>
        </View>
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
      </KeyboardAvoidingView>

      {/* <View style={styles.tabBarInfoContainer}>
        <Text style={styles.tabBarInfoText}>
          This is a tab bar. You can edit it in:
        </Text>

        <View
          style={[styles.codeHighlightContainer, styles.navigationFilename]}>
          <MonoText style={styles.codeHighlightText}>
            navigation/MainTabNavigator.js
          </MonoText>
        </View>
      </View> */}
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
    top: '75%',
    zIndex: 1
  },
  header: {
    fontSize: 25,
    fontWeight: "bold",
  },
  loginContainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    width: layout.window.width - 80,
    alignSelf: "center",
    alignItems: "center",
  },
  logoContainer: {
    width: "100%",
    height: 100,
    marginVertical: 20,

  },
  logo: {
    resizeMode: "contain"
  },
  inputsContainer: {
    width: "100%",
    borderColor: "#f6f8fa",
    display: "flex",
    borderWidth: 2,
    height: 100,
    borderRadius: 10,
  },
  input: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderBottomColor: "#f6f8fa",
    borderBottomWidth: 2,
    paddingHorizontal: 20,
    fontSize: 18
  },
  noBorder: {
    borderBottomWidth: 0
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
  },
  enabledButtonText: {
    color: "#FFFFFF"
  },
  disabledButtonText: {
    color: "#f6f8fa"
  },
  forgotPassword: {
    color: "#C4C4C9",
    fontWeight: "bold",
  }


});

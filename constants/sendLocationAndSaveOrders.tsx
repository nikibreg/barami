import { token, isTrue, logout } from "./API";
import { AsyncStorage } from "react-native";

export default async function sendLocation() {
    const TOKEN = await token();
    if (TOKEN) {
        window.navigator.geolocation.getCurrentPosition((position) => {
            if (position) {
                const { latitude, longitude } = position.coords
                const endpoint = 'https://baramiwarehouse.com/UserApiController/loc';
                const body = new FormData();
                body.append('TOKEN', TOKEN);
                body.append('lat', latitude.toString());
                body.append('long', longitude.toString());
                fetch(endpoint, {
                    body,
                    method: 'post'
                })
                    .then((r) => {
                        // console.log(r.status)
                        r.json()
                            .then(async (json) => {
                                const { ORDERS, OFFERS } = json
                                if (json.error) {
                                    if (isTrue(json.error)) {
                                        logout()
                                    }
                                }
                            })
                    })
            }
        }, (error) => {
            console.log(error)
        },
            {
                enableHighAccuracy: true
            })
    }

}
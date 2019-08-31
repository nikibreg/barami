import { token, isTrue, logout } from "./API";

export default async function sendLocation(props) {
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
                        r.json().then(json=>{
                            console.log('loc response:', json)
                            if(json.error){
                                if(isTrue(json.error)){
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
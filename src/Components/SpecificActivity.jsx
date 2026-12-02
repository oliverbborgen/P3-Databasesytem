import {useEffect, useState} from "react";
import "./SpecificActivityCSS.css"
import {MapContainer, Marker, TileLayer} from "react-leaflet";
import {getActivityById} from "@/API/Activity"


export function OpenActivity(ActivityID){

    // Contains the current activity
    const [currentActivity, setActivity] = useState()

    // Fetches the activity from the server using only the ID
    useEffect(() => {
        (async function () {
            const data = await getActivityById(ActivityID);
            setActivity(await data);
        }())
    }, []);


    return(
        <>
            <div className={'background'}>
                <div className={'title'}>
                    Christmas Party
                </div>
                <div className={'dateTitle'}>
                    Wednesday the 12. december 2026 12.00 PM
                </div>
                <div className={'locationTitle'}>
                    Cassiopeia - Selma Lagerløfsvej 300
                    <br/>
                    5.1.162
                </div>

                <div className={'posterImage'}></div>

                <div className={'infoPanel'}>
                    <div className={'confirmation'}>
                        Latest Confirmation date 10. december
                    </div>
                    <div className={'Publicity'}>
                        Publicity:
                    </div>
                    <div className={'owner'}>
                        F-klub — Kresten Goated
                    </div>
                    <div className={'profilImage'}></div>
                    <div className={'description'}>
                        <div className={'descriptionText'}>
                            Hohohooo  Save the date <br/>
                            Den 5. december er der institut-julefrokost for alle på Computer science <br/>
                            Hohooo  Det vil blive afholdt i kantinen på Cass. <br/>
                            Mere info kommer senere hohohoooo <br/>
                            Ved spørgsmål henvend dig gerne til Sofie Lindtoft Wøhlk.
                        </div>
                    </div>
                </div>
                <div className={'buttonBackground'}></div>
                <div className={'chatBackground'}>
                    <div className={'chatInputField'}>

                    </div>
                </div>
                <div className={'mapPosition'}>
                    <MapContainer center={[57.01248964906922, 9.990847676851102]} zoom={18} maxZoom={19}  minZoom={14} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
                        <TileLayer
                            //attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />
                        <Marker position={[57.01248964906922, 9.990847676851102]}></Marker>
                    </MapContainer>

                    <div className={'mapLocation'}>
                        <div className={'mapLocationText'}>
                            Cassiopeia - Selma Lagerløfsvej 300
                            <br/>
                            5.1.162
                        </div>
                    </div>
                </div>
            </div>
        </>

    )


}

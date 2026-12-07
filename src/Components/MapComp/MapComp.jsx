import {MapContainer, Marker, Polygon, Polyline, Popup, TileLayer} from "react-leaflet";
import 'leaflet/dist/leaflet.css';
import '@/Components/MapComp/MapCSS.css'
import {map} from "leaflet";
import {useEffect, useState} from "react";
import {getAllActivities} from "@/Api/Activity.js";


function Created(){
    map.invalidateSize = function () {};
    { setTimeout(() => map.invalidateSize(), 100); }
}

// Splits the first part of the string
function splitStringDate(string){
    let newString = []
    newString = string.split("T");
    let date = newString[0];
    return(date)
}

// Splits the second part of the string
function splitStringTime(string){
    let newString = []
    newString = string.split("T");
    let time = newString[1];
    // This subtracks a part of a string into a new string
    // Used to remove the seconds from the time
    let newTime = time.substring(0,5)
    return(newTime)
}


export default function Map (){

    const [center, setCenter] = useState([57.01218667907996, 9.991424290881643])
    const [activityPosts, setActivityPosts] = useState([])

    useEffect(() => {
        (async function () {
            const data = await getAllActivities();
            const temp = [];
            for(let i = 0; i < 6; i++){
                if (await data[i] != null){
                    temp.push(await data[i])
                }
            }
            setActivityPosts(await temp);
        }())
    }, []);


    function ContructActivities(){
        return(
            <>
                {activityPosts.map(a => (
                    <Marker position={a.coordinates} key={a.id}>
                        <Popup>
                            {a.name} <br /> {a.desc}
                        </Popup>
                    </Marker>
                ))}
            </>
        )
    }

    function ItemContainer( ){
        return(
            <>
                {activityPosts.map(a => (
                    <div className={'postLimit'} key={a.activityId}>
                        <div className={'postStyle'}>
                            <div className={'postTittle'}>
                                {a.information.name}
                            </div>
                            <div className={'postDate'}>
                                {splitStringDate(a.endDate)} {splitStringTime(a.endDate)}
                            </div>
                        </div>
                    </div>
                ))}
            </>
        );
    }

    return(
        <div style={{ position: "absolute", height: '42.5vw', width: '100%', top:'3vw', zIndex: '1050'}}>
            <MapContainer center={center} zoom={18} maxZoom={19}  minZoom={14} scrollWheelZoom={true} zoomControl={false} style={{ height: '100%', width: '100%' }}>
                <TileLayer
                    //attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
            </MapContainer>
            <Created/>



            <div className={'containerPos'}>
                <ItemContainer/>
            </div>

        </div>
        );
}



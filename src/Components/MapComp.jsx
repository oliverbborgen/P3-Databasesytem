import {MapContainer, Marker, Polygon, Polyline, Popup, TileLayer} from "react-leaflet";
import 'leaflet/dist/leaflet.css';
import {map} from "leaflet";
import {useEffect, useState} from "react";


function Created(){
    map.invalidateSize = function () {};
    { setTimeout(() => map.invalidateSize(), 100); }
}

let Center = [57.01218667907996, 9.991424290881643]

let activities = [
    {id: 1, name: "CS Gooners", coordinates: [57.01248964906922, 9.990847676851102], desc: "Killing everyone"},
    {id: 2, name: "Board Games Night", coordinates: [57.01246134086682, 9.991521857981486], desc: "Boarding everyone"}

]

export function updateCenter(lag, lng){
    Center = [lag, lng]
}

export default function Map ({position, sizeHight, sizeWith}){

    //const [mapCenter, setMapCenter] = useState([57.01218667907996, 9.991424290881643])
/*
    const [activities, setActivity] = useState([
        {id: 1, name: "CS Gooners", corrdionts: [57.01248964906922, 9.990847676851102], desc: "Killing everyone"},
        {id: 2, name: "Board Games Night", corrdionts: [57.01246134086682, 9.991521857981486], desc: "Boarding everyone"}

    ]);
*/
/*
    function centerUser(lat, lng){

        setMapCenter([lat,lng])
    }
*/

    function ContructActivities(){
        return(
            <>
            {activities.map(a => (
                    <Marker position={a.coordinates} key={a.id}>
                        <Popup>
                            {a.name} <br /> {a.desc}
                        </Popup>
                    </Marker>
            ))}
            </>
        )
    }

    return(
        <div style={{ position: position, height: sizeHight, width: sizeWith}}>
            <MapContainer center={Center} zoom={18} maxZoom={19}  minZoom={14} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <ContructActivities/>
            </MapContainer>
            <Created/>
        </div>
        );
}



//export default Map;
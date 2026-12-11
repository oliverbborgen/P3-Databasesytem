import {MapContainer, Marker, Popup, TileLayer} from "react-leaflet";
import 'leaflet/dist/leaflet.css';
import {map} from "leaflet";
import {useState} from "react";
import { ListingMain } from "@/Components/ActivitySideList.jsx"


function Created(){
    map.invalidateSize = function () {};
    { setTimeout(() => map.invalidateSize(), 100); }
}


export default function Map (){

    const [center, setCenter] = useState([57.01218667907996, 9.991424290881643])



    return(
        <div style={{ position: "absolute", height: '95%', width: '100%', top:'2vw', zIndex: '1050'}}>
            <MapContainer center={center} zoom={18} maxZoom={19}  minZoom={14} scrollWheelZoom={true} zoomControl={false} style={{ height: '100%', width: '100%' }}>
                <TileLayer
                    //attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
            </MapContainer>
            <Created/>
            <div style={{
                position: "absolute",
                top: "1vw",
                left: "80%",
                height: "80%"
            }}>
                <ListingMain/>
            </div>

        </div>
        );
}



import {MapContainer, Marker, Polygon, Polyline, Popup, TileLayer} from "react-leaflet";
import 'leaflet/dist/leaflet.css';
import {map} from "leaflet";
import {useState} from "react";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import backdrop from "bootstrap/js/src/util/backdrop.js";

//Temp Activities for testing
let activities =[
    {id: 1, name: "CS Grinding", coordinates: [57.01248964906922, 9.990847676851102], desc: "Making ranks and kicking ass"},
    {id: 2, name: "Board Games Night", coordinates: [57.01246134086682, 9.991521857981486], desc: "Boarding everyone"},
    {id: 3, name: "Fire Drills", coordinates: [57.01248964906922, 9.990847676851102], desc: "Stop, drop and roll"},
    {id: 4, name: "Game of Life", coordinates: [57.01246134086682, 9.991521857981486], desc: "Stop, drop and cry"}
]


function Created(){
    map.invalidateSize = function () {};
    { setTimeout(() => map.invalidateSize(), 100); }
}


export default function Map ({position, sizeHight, sizeWith}){

    const [center, setCenter] = useState([57.01218667907996, 9.991424290881643])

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

    function updateCenter(newCenter){
        setCenter(newCenter);
        console.log("Updated center")
    }

    function ListingContainer(){
        return(
            <Container style={{position: 'fixed', top: '50px', right: '-50px', width: '575px', background: 'rgb(102 102 102 / 0.63)', overflowY: 'scroll'}}>
                <Row>
                    <ItemContainer
                        curActivities={activities}
                    />
                </Row>
            </Container>

        )

    }

    function ItemContainer( ){
        return(
            <>
                {activities.map(a => (
                    <Row key={a.id}>
                        <Card style={CardStyle}>
                            <Card.Body>
                                <Card.Title style={{marginLeft: '60%', marginTop: '1%'}}>{a.name}</Card.Title>
                                <Card.Text style={{marginLeft: '60%', marginTop: '5%'}}>
                                    {a.desc}
                                </Card.Text>
                                <Button variant="primary" style={{marginLeft: '60%', marginTop: '10%'}}
                                        onClick={updateCenter(a.coordinates)}
                                >
                                    Show on map
                                </Button>
                            </Card.Body>
                        </Card>
                    </Row>
                ))}
            </>

        );

    }

    return(
        <div style={{ position: position, height: sizeHight, width: sizeWith}}>
            <MapContainer center={center} zoom={18} maxZoom={19}  minZoom={14} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
                <TileLayer
                    //attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <ContructActivities/>
            </MapContainer>

            <Created/>

            <ListingContainer/>

        </div>
        );
}


const Backdrop = {
    position: 'relative',
    height: '500px',
    width: '100px',
    right: '10px',
    zIndex: '1040',
    backgroundColor: '#666666',
    //opacity: '0.5',
};

const CardStyle = {
    position: 'relatvie',
    height: '100%',
    right: '-8px',
    width: '98%',

    borderRadius:  '15px 0 0 15px',
    //opacity: '1',
    backgroundColor: '#232323',
    //opacity: '0.5',
};



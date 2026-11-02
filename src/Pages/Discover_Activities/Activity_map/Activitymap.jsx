import Navbar from "@/Components/Navbar";
import { updateCenter } from "@/Components/MapComp.jsx";
import Map from "@/Components/MapComp.jsx";
import {useState} from "react";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Image from 'react-bootstrap/Image';
import backdrop from "bootstrap/js/src/util/backdrop.js";
import {Circle} from "react-leaflet";

let activities = [
    {id: 1, name: "CS Gooners", coordinates: [57.01248964906922, 9.990847676851102], desc: "Killing everyone"},
    {id: 2, name: "Board Games Night", coordinates: [57.01246134086682, 9.991521857981486], desc: "Boarding everyone"}
]


export default function ActivityMap() {

    const [currentUpdate, setUpdate] = useState(0)

  return (
    <div className="page">
      <Navbar />

      <main className="page-content">
          {/*<h1>Activity Map</h1> */}
        {/* page content goes here */}
          <Map
              sizeHight={'790px'}
              sizeWith={'1125px'}
              position={'relative'}
          />

      </main>
        <ItemListing />

    </div>
  );
}


const Backdrop = {
    position: 'relatvie',
    //display: 'flex',
    overflow: 'hidden',
    //flex: '0 0 50%',
    height: '800px',
    with: '100px',
    zIndex: '1040',
    //top: '-790px',
    bottom: '0',
    //left: '1125px',
    right: '0',
    backgroundColor: '#666666',
    //opacity: '0.5',
    marginRight: '740px'
};

const CardStyle = {
    position: 'relatvie',
    height: '200px',
    with: '300px',
    right: '0',
    marginRight: '0',
    borderRadius:  '15px 0 0 15px',

    backgroundColor: '#232323',
    //opacity: '0.5',
};

function  ItemListing(){

    return(
        <Container style={Backdrop}>
            <Row>
                <ItemContainer/>
            </Row>
        </Container>
    );

}


function ItemContainer(){
    return(
        <>
            {activities.map(a => (
                <Col key={a.id}>
                    <Card style={CardStyle}>
                        <Card.Body>

                            <Card.Title style={{marginLeft: '125px', marginTop: '10px'}}>{a.name}</Card.Title>
                            <Card.Text style={{marginLeft: '125px', marginTop: '50px'}}>
                                {a.desc}
                            </Card.Text>
                            <Button variant="primary" style={{marginLeft: '125px', marginTop: '80px'}}>Show on map</Button>
                        </Card.Body>
                    </Card>
                </Col>
            ))
            }
        </>

    );

}
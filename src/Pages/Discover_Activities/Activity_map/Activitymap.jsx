import Navbar from "@/Components/Navbar";
import Map from "@/Components/MapComp.jsx";
import {useState} from "react";


export default function ActivityMap() {

  return (
    <div className="page">
      <Navbar />

      <main className="page-content">
          {/*<h1>Activity Map</h1> */}
        {/* page content goes here */}
          <Map
              sizeHight={'645px'}
              sizeWith={'1000px'}
              position={'relative'}
          />

      </main>

    </div>
  );
}




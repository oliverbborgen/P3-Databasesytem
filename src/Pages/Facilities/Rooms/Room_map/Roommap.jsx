import Navbar from "@/Components/Navbar";
import Map from "@/Components/MapComp/MapComp.jsx";

export default function RoomMap() {
  return (
    <div className="page">
      <Navbar />
      <main className="page-content">
          {/*<h1>Room Map</h1>*/}
        {/* page content goes here */}
          <Map
              sizeHight={'790px'}
              sizeWith={'1120px'}
              position={'reletive'}
          />
      </main>
    </div>
  );
}
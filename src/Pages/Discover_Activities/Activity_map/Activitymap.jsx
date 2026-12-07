import Navbar from "@/Components/Navbar";
import Map from "@/Components/MapComp/MapComp.jsx";


export default function ActivityMap() {

  return (
    <div className="page">
      <Navbar />

      <main className="page-content">
          {/*<h1>Activity Map</h1> */}
        {/* page content goes here */}
          <Map/>

      </main>

    </div>
  );
}




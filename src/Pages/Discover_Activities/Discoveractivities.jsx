import Navbar from "@/Components/Navbar";
import {Discover} from "@/Components/DiscoverComp.jsx";

export default function DiscoverActivities() {
  return (
    <div className="page">
      <Navbar />
      <main className="page-content">
          {/*<h1>Discover Activities</h1>*/}
          {/* page content goes here */}
          <Discover/>
      </main>
    </div>
  );
}
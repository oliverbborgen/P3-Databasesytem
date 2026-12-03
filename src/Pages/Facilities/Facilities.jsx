import Navbar from "@/Components/Navbar";
import {FacilityListing} from "@/Components/Facility/FacilityComp.jsx"

export default function Facilities() {
  return (
    <div className="page">
      <Navbar />
      <main className="page-content">
        <FacilityListing/>
        {/* page content goes here */}
      </main>
    </div>
  );
}
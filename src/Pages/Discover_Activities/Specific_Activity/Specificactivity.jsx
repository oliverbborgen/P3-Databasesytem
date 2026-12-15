import Navbar from "@/Components/Navbar";
import SpecificGroupPage from "@/Components/GroupPages/SpecificGroupPage.jsx";
import {OpenActivity} from "@/Components/SpecificActivity.jsx";
import { useParams } from "react-router-dom";

export default function SpecificActivity() {
  const { ActivityID } = useParams();
  return (
    <div className="page">
      <Navbar />
      <main className="page-content">
        <h1>Specific Activity</h1>
          <OpenActivity ID={ActivityID}/>
      </main>
    </div>
  );
}
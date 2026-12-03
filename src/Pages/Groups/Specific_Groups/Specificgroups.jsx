import Navbar from "@/Components/Navbar";
import SpecificGroupPage from "@/Components/GroupPages/SpecificGroupPage.jsx";
import { useParams } from "react-router-dom";

export default function SpecificGroups() {
  const { groupId } = useParams();
  return (
    <div className="page">
      <Navbar />
      <main className="page-content">
          <SpecificGroupPage groupId={groupId} />
      </main>
    </div>
  );
}
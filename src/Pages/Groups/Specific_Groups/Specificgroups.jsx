import Navbar from "@/Components/Navbar";
import SpecificGroupPage from "@/Components/GroupPages/SpecificGroupPage.jsx";

export default function SpecificGroups() {
  return (
    <div className="page">
      <Navbar />
      <main className="page-content">
          <SpecificGroupPage/>
      </main>
    </div>
  );
}
import Navbar from "@/Components/Navbar";
import GroupPage from "@/Components/GroupPages/GroupPage";


export default function DiscoverGroups() {
  return (
    <div className="page">
      <Navbar />
      <main className="page-content">
          <GroupPage/>
      </main>
    </div>
  );
}
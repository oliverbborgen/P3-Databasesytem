import Navbar from "@/Components/Navbar";
import MyGroups from "@/Components/GroupPages/MyGroups";

export default function Mygroups() {
  return (
    <div className="page">
      <Navbar />
      <main className="page-content">
        <MyGroups />
      </main>
    </div>
  );
}
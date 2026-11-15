import Navbar from "@/Components/Navbar";
import CreateActivity from "@/Components/CreateActivity";

export default function CreateActivityPage() {
  return (
    <div className="page">
      <Navbar />
      <main className="page-content">
        <CreateActivity />
      </main>
    </div>
  );
}
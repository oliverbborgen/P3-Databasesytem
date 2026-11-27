import Navbar from "@/Components/Navbar";
import Calendarcomp from "@/Components/Calendarcomp"; // path to the component file I gave you

export default function CalendarPage() {
  return (
    <div className="page">
      <Navbar />
      <main className="page-content">
        <h1>Calendar</h1>
        <Calendarcomp />
      </main>
    </div>
  );
}
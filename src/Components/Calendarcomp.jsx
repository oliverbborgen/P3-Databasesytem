import { useState, useRef, useMemo, useCallback } from "react";
import FullCalendar, { useCalendarController } from "@fullcalendar/react";
import themePlugin from "@fullcalendar/react/themes/monarch"; // YOUR THEME
import dayGridPlugin from "@fullcalendar/react/daygrid";

// stylesheets
import "@fullcalendar/react/skeleton.css"; // ALWAYS NEED SKELETON
import "@fullcalendar/react/themes/monarch/theme.css"; // YOUR THEME
import "@fullcalendar/react/themes/monarch/palettes/purple.css"; // YOUR THEME'S PALETTE

// Defined outside the component so the plugins array is stable between renders
const plugins = [themePlugin, dayGridPlugin];

// Sample events in the current month so you can see them straight away
function buildSampleEvents() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  return [
    { title: "event 1", date: `${y}-${m}-01` },
    { title: "event 2", date: `${y}-${m}-02` },
    { title: "event 3", date: `${y}-${m}-15` },
  ];
}

// Content injection: custom event rendering with JSX
function renderEventContent(eventInfo) {
  return (
    <>
      <b>{eventInfo.timeText}</b>
      <i>{eventInfo.event.title}</i>
    </>
  );
}

export default function Calendarcomp() {
  // Props are reactive: toggling this updates the calendar automatically
  const [weekends, setWeekends] = useState(true);

  // Calendar API via ref (for date navigation etc.)
  const calendarRef = useRef(null);

  // Controller: lets us build our own toolbar outside the component
  const controller = useCalendarController();
  const buttons = controller.getButtonState();

  // Memoized so the calendar doesn't see "new" values on every render
  const events = useMemo(() => buildSampleEvents(), []);

  // Handler: called when the user clicks a date
  const handleDateClick = useCallback((info) => {
    alert(info.dateStr);
  }, []);

  function goNext() {
    const calendarApi = calendarRef.current.getApi();
    calendarApi.next();
  }

  function goPrev() {
    const calendarApi = calendarRef.current.getApi();
    calendarApi.prev();
  }

  return (
    <div>
      {/* Custom toolbar */}
      <div className="toolbar">
        <button onClick={goPrev}>Prev</button>
        <button onClick={() => controller.today()}>{buttons?.today?.text ?? "Today"}</button>
        <button onClick={goNext}>Next</button> 
        <div className="toolbar-title">{controller.view?.title}</div>
        <button onClick={() => setWeekends(!weekends)}>toggle weekends</button>
      </div>

      <FullCalendar
        ref={calendarRef}
        controller={controller}
        plugins={plugins}
        initialView="dayGridMonth"
        weekends={weekends}
        events={events}
        dateClick={handleDateClick}
        eventContent={renderEventContent}
      />
    </div>
  );
}
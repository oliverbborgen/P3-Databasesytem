import FullCalendar, { useCalendarController } from "@fullcalendar/react";
import themePlugin from "@fullcalendar/react/themes/monarch"; // the theme
import dayGridPlugin from "@fullcalendar/react/daygrid";
import { useState, useRef, useCallback, useEffect } from "react";
import { getAllActivities } from "@/api/Activity";
import "./calendarcomp.css";

// styles
import "@fullcalendar/react/skeleton.css"; // ALWAYS NEED SKELETON
import "@fullcalendar/react/themes/monarch/theme.css"; // THEME
import "@fullcalendar/react/themes/monarch/palettes/purple.css"; //THEME'S PALETTE

// Defined outside the component so the plugins are reliable
const plugins = [themePlugin, dayGridPlugin];

function activityToEvent(a) {
  return {
    id: String(a.activityId ?? a.id),
    title: a.information?.name ?? a.name ?? "Activity",
    start: a.startDate,
    end: a.endDate,
    extendedProps: {
      location: a.location,
      description: a.information?.description,
      isPublic: a.information?.isPublic,
    },
  };
}

// Custom event rendering
function renderEventContent(eventInfo) {
  return (
    <>
      <b>{eventInfo.timeText}</b>
      <i>{eventInfo.event.title}</i>
    </>
  );
}

export default function Calendarcomp() {
  //toggling this updates the calendar automatically
  const [weekends, setWeekends] = useState(true);

  // Calendar API via ref (for date navigation etc.)
  const calendarRef = useRef(null);

  // lets us build our own toolbar outside the component
  const controller = useCalendarController();
  const buttons = controller.getButtonState();

const [events, setEvents] = useState([]);

    const loadEvents = useCallback(async () => {
    try {
        const activities = await getAllActivities();
        console.log("Activities from backend:", activities); // remove once it works
        setEvents(activities.map(activityToEvent));
    } catch (error) {
        console.error("Could not load activities:", error);
    }
    }, []);

    useEffect(() => {
    loadEvents();
    }, [loadEvents]);

  // called when the user clicks a date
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
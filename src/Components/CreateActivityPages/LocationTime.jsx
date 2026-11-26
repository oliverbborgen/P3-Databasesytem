import DatePicker from 'react-datepicker';
import { addMonths } from 'date-fns';
import 'react-datepicker/dist/react-datepicker.css';



export default function LocationTime({createValues, handleCreateData }) {

  //Combines the date and time into a single Date object
function updateDateTime(date, time) {
  if (!date || !time) return date;

  const [hours, minutes] = time.split(":");

  const updatedDate = new Date(date);

  updatedDate.setHours(Number(hours), Number(minutes), 0, 0);

  return updatedDate;
}

// Formats the time to a string in "HH:mm" format
function formatTime(date) {
  if (!date) return "";

  return date.toTimeString().slice(0, 5);
}

  return (
    <div>

          <div className="calendarSection">
            <h3>Choose date(s)</h3>

            <DatePicker
              selected={createValues.StartDateTime}
              onChange={(dates) => {
                const [start, end] = dates;

                handleCreateData("StartDateTime", start);
                handleCreateData("EndDateTime", end);
              }}
              startDate={createValues.StartDateTime}
              endDate={createValues.EndDateTime}
              selectsRange
              inline
              minDate={new Date()}
              maxDate={addMonths(new Date(), 5)}
              showDisabledMonthNavigation
            />
          </div>

          <div className="timeSection">
            <h3>Choose time</h3>

            <label>Start time</label>
              <input
                type="time"
                className="form-control"
                step="900"
                value={formatTime(createValues.StartDateTime)}
                onChange={(e) => {
                  const updateDate = updateDateTime(
                    createValues.StartDateTime,
                    e.target.value
                  );
                  
                  handleCreateData("StartDateTime", updateDate);
                
                }}
              />

                <label>End time</label>
                <input
                  type="time"
                  className="form-control"
                  step="900"
                  disabled={!createValues.EndDateTime}
                  value={formatTime(createValues.EndDateTime)}
                  onChange={(e) => {
                    const updateDate = updateDateTime(
                      createValues.EndDateTime,
                      e.target.value
                    );
                    
                    handleCreateData("EndDateTime", updateDate);
                }}
              />
          </div>
      </div>
  );
}
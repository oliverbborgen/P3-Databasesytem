import DatePicker from 'react-datepicker';
import { addMonths } from 'date-fns';
import 'react-datepicker/dist/react-datepicker.css';
import Form from 'react-bootstrap/Form';
import { useState, useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import { getFacilities } from '@/api/Facility';

const CASSIOPEIA_ADDRESS = "Selma Lagerløfs Vej 300, 9220 Aalborg";

export default function LocationTime({createValues, handleCreateData }) {

  const atCassiopeia = createValues.Location === CASSIOPEIA_ADDRESS;
  const [facilityOpen, setFacilityOpen] = useState(false);
  const [facilities, setFacilities] = useState([]);

  // load the facilities when the list is opened, or when a facility is already chosen
  useEffect(() => {
    if ((!facilityOpen && !createValues.FacilityID) || facilities.length > 0) return;
    getFacilities()
      .then(setFacilities)
      .catch((error) => console.error("Could not load facilities:", error));
  }, [facilityOpen]);

  // forget the facility when the location is no longer Cassiopeia
  useEffect(() => {
    if (!atCassiopeia) {
      setFacilityOpen(false);
      if (createValues.FacilityID) handleCreateData("FacilityID", "");
    }
  }, [atCassiopeia]);  

    const selectedFacility = facilities.find(
    (facility) => facility.facilityId === createValues.FacilityID
  );
  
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
          <div className="locationSection">
            
            <h3>Choose location</h3>
          
            <label htmlFor="location">Address</label>
            <input
              type="text"
              id="location"
              className="form-control"
              placeholder="Enter an address"
              autoComplete="off"
              value={createValues.Location}
              onChange={(e) => handleCreateData("Location", e.target.value)}
            />

            <Form.Check
              type="switch"
              id="cassiopeia-switch"
              label="Is this activity at Cassiopeia?"
              checked={createValues.Location === CASSIOPEIA_ADDRESS}
              onChange={(e) =>
                handleCreateData("Location", e.target.checked ? CASSIOPEIA_ADDRESS : "")
              }
            />
          </div>

          <div className="calendarRow">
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

            {atCassiopeia && (
              <div className="facilitySection">
                <Button
                  variant="outline-primary"
                  onClick={() => setFacilityOpen(!facilityOpen)}
                >
                  + Add a facility
                </Button>

                {selectedFacility && !facilityOpen && (
                  <div className="facilityChosen">
                    <span className="facilityName">{selectedFacility.name}</span>
                    <span className="facilityDescription">{selectedFacility.description}</span>
                  </div>
                )}              

                {facilityOpen && (
                  <ul className="facilityList">
                    {facilities.map((facility) => (
                      <li
                        key={facility.facilityId}
                        className={
                          createValues.FacilityID === facility.facilityId
                            ? "facilityItem facilitySelected"
                            : "facilityItem"
                        }
                        onClick={() =>
                          handleCreateData(
                            "FacilityID",
                            createValues.FacilityID === facility.facilityId
                              ? ""
                              : facility.facilityId
                          )
                        }
                      >
                        <span className="facilityName">{facility.name}</span>
                        <span className="facilityDescription">{facility.description}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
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
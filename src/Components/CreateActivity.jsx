import { useState } from "react";
import { createInformation } from "@/api/Information";
import { createActivity } from "@/api/Activity";
import DescribeActivity from "@/Components/CreateActivityPages/DescribeActivity";
import LocationTime from "@/Components/CreateActivityPages/LocationTime";
import Publish from "@/Components/CreateActivityPages/Publish";
import CloseButton from 'react-bootstrap/CloseButton';
import "@/Components/CreateActivityPages/CreateActivity.css";
import Image from 'react-bootstrap/Image';
import testImage from '@/assets/LucasTestFoto.png';

      //source: https://github.com/Mediumtutorial/multistep-form/blob/main/src/App.js

export default function CreateActivity({ expanded, setExpanded }) {
const [createData, setCreateData] = useState({
    StartDateTime: new Date(),
    EndDateTime: new Date(),
    Location: "",
    Coordinates: "",
    FacilityID: "",
    informationID: "",
    GroupID: ""
});

const [information, setInformation] = useState({
    Name: "",
    Description: "",
//    CreationDate: "",
    isPublic: true,
})

const [step, setStep] = useState(1);
const totalStep = 3;
  if (!expanded) return null;


  function nextStep() {   console.log("Current step:", step);
    if (step < totalStep) {
      setStep(step + 1);}
    }


  function prevStep() {
      if (step > 1) {
        setStep(step - 1);}
    }


 //saves the input data from the form to the information state object
const handleInputData = (input, value) => {
  setInformation((previous) => ({
    ...previous,
    [input]: value,
  }));
};

//formats the date and time to the format that the backend expects
function formatDateTime(date) {
    return date.getFullYear() + "-" +
        String(date.getMonth() + 1).padStart(2, "0") + "-" +
        String(date.getDate()).padStart(2, "0") + "T" +
        String(date.getHours()).padStart(2, "0") + ":" +
        String(date.getMinutes()).padStart(2, "0") + ":00";
}

//handles the publish button click, sends the data to the backend
const handlePublish = async () => {
    try {
        // Check if both dates are selected
        if (!createData.StartDateTime || !createData.EndDateTime) {
            alert("Please select both start and end dates.");
            return;
        }
        //Send createData to backend
        const savedInformation = await createInformation({
            name: information.Name,
            description: information.Description,
            isPublic: information.isPublic
        });

        console.log("Saved information:", savedInformation);

        //Send createData to backend
        const savedActivity = await createActivity({
            startDate: formatDateTime(createData.StartDateTime),
            endDate: formatDateTime(createData.EndDateTime),
            location: createData.Location,
            coordinates: createData.Coordinates,
            information: { informationId: savedInformation.informationId }
        });

    } catch (error) {
        console.error("Error:", error);
    }
};

console.log("Input data:", information);

//saves the input data from the form to the createData state object
const handleCreateData = (input, value) => {
  setCreateData((previous) => ({
    ...previous,
    [input]: value,
  }));
};

console.log("Create data:", createData);


//renders the current page based on the step
let currentPage;

switch (step) {
  case 1:
    currentPage = (
      <DescribeActivity
        values={information}
        handleInputData={handleInputData}
      />
    );
    break;

  case 2:
    currentPage = (
      <LocationTime
        values={information}
        handleInputData={handleInputData}
        createValues={createData}
        handleCreateData={handleCreateData}
      />
    );
    break;

  case 3:
    currentPage = (
      <Publish
        handleInputData={handleInputData}
        values={information}
        createValues={createData}
        handleCreateData={handleCreateData}
      />
    );
    break;
  }

  return (
    <>
      <div className="size">
        <CloseButton
          className="close"
          onClick={() => setExpanded(false)}
        />

        <div className="activityHeader">
          <input
            type="text"
            value={information.Name}
            placeholder="Enter activity name"
            className="formName"
            onChange={(e) => handleInputData("Name", e.target.value)}
          />

          <div className="overview">
            <h3 className={step === 1 ? "activeStep" : ""}>
              Describe Activity
            </h3>

            <h3 className={step === 2 ? "activeStep" : ""}>
              Location and time
            </h3>

            <h3 className={step === 3 ? "activeStep" : ""}>
              Publish
            </h3>
          </div>
        </div>

        <div className="createActivityLayout">
          <div className="activityImage">
            <Image src={testImage} fluid />
          </div>

          <div className="createActivityContent">
            {currentPage}
        </div>
      </div>

      <div className="navigationButtons">
        {step > 1 && (
          <button onClick={prevStep} className="prevButton">
            Previous
          </button>
        )}

        {step < 3 && (
          <button onClick={nextStep} className="nextButton">
            Next
          </button>
        )}

        {step === 3 && (
          <button className="nextButton"
          onClick={handlePublish}>
            Publish
          </button>
        )}
        </div>
      </div>
    </>
  );
}

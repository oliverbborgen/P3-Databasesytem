import { useState, useEffect } from "react";
import { createInformation } from "@/api/Information";
import { createActivity } from "@/api/Activity";
import { getTags } from "@/api/TagList";
import { createInformationTag } from "@/api/InformationTag";
import DescribeActivity from "@/Components/CreateActivityPages/DescribeActivity";
import LocationTime from "@/Components/CreateActivityPages/LocationTime";
import Publish from "@/Components/CreateActivityPages/Publish";
import CloseButton from 'react-bootstrap/CloseButton';
import "@/Components/CreateActivityPages/CreateActivity.css";
import { uploadInfoPic } from "@/api/InfoPic";
//import Image from 'react-bootstrap/Image';
//import testImage from '@/assets/LucasTestFoto.png';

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

const [tags, setTags] = useState([]);
const [selectedTagIds, setSelectedTagIds] = useState([]);

useEffect(() => {
  getTags()
    .then(setTags)
    .catch((error) => console.error("Could not load tags:", error));
}, []);

const [pictureFile, setPictureFile] = useState(null);
const [picturePreview, setPicturePreview] = useState(null);
const [invitedUsers, setInvitedUsers] = useState([]);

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

const toggleTag = (tagId) => {
  setSelectedTagIds((previous) =>
    previous.includes(tagId)
      ? previous.filter((id) => id !== tagId)
      : [...previous, tagId]
  );
};

const toggleInvite = (user) => {
  setInvitedUsers((previous) =>
    previous.some((u) => u.userId === user.userId)
      ? previous.filter((u) => u.userId !== user.userId)
      : [...previous, user]
  );
};

const handlePictureChange = (e) => {
  const file = e.target.files[0];
  if (!file) return;
  setPictureFile(file);
  setPicturePreview(URL.createObjectURL(file));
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
            return false;
        }
        if (!information.Name.trim()) {
            alert("Please enter an activity name.");
            return false;
        }
        if (createData.EndDateTime < createData.StartDateTime) {
            alert("The end time can't be before the start time.");
            return false;
        }
        if (!createData.Location.trim()) {
            alert("Please enter an address.");
            return false;
        }
        //Send createData to backend
        const savedInformation = await createInformation({
            name: information.Name,
            description: information.Description,
            public: information.isPublic
        });

        console.log("Saved information:", savedInformation);

        //Send createData to backend
        const savedActivity = await createActivity({
            startDate: formatDateTime(createData.StartDateTime),
            endDate: formatDateTime(createData.EndDateTime),
            location: createData.Location,
            coordinates: createData.Coordinates,
            facilityId: createData.FacilityID || null,
            groupId: createData.GroupID || null,
            information: { informationId: savedInformation.informationId },
            invitedUserIds: invitedUsers.map((user) => user.userId),
        });

        if (pictureFile) {
          await uploadInfoPic(savedInformation.informationId, pictureFile);
        }

        await Promise.all(
            selectedTagIds.map((tagId) =>
                createInformationTag({
                    information: { informationId: savedInformation.informationId },
                    tag: { tagId },
                })
            )
        );

        return true;

    } catch (error) {
        console.error("Error:", error);
        alert("Something went wrong while publishing. Please try again.");
        return false;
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
          tags={tags}
          selectedTagIds={selectedTagIds}
          toggleTag={toggleTag}
          invitedUsers={invitedUsers}
          toggleInvite={toggleInvite}
          createValues={createData}
          handleCreateData={handleCreateData}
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
            <label className="pictureUpload">
              {picturePreview ? (
                <img src={picturePreview} alt="Activity" />
              ) : (
                <span>Click to upload a poster</span>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handlePictureChange}
                className="pictureInput"
              />
            </label>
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
          <button
            className="nextButton"
            onClick={async () => {
              const ok = await handlePublish();
              if (!ok) return;

              setInformation({ Name: "", Description: "", isPublic: true });
              setCreateData({
                StartDateTime: new Date(),
                EndDateTime: new Date(),
                Location: "",
                Coordinates: "",
                FacilityID: "",
                informationID: "",
                GroupID: ""
              });
              setSelectedTagIds([]);
              setStep(1);
              setExpanded(false);
              setPictureFile(null);
              
              setPicturePreview(null);
              setInvitedUsers([]);
            }}
          >
            Publish
          </button>
        )}
        </div>
      </div>
    </>
  );
}

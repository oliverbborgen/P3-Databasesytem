import { useState, useRef } from "react";
import DescribeActivity from "@/Components/CreateActivityPages/DescribeActivity";
import LocationTime from "@/Components/CreateActivityPages/LocationTime";
import Publish from "@/Components/CreateActivityPages/Publish";
import CloseButton from 'react-bootstrap/CloseButton';
import "@/Components/CreateActivityPages/CreateActivity.css";

export default function CreateActivity({ expanded, setExpanded }) {
const [createData, setCreateData] = useState({
    StartDate: "",
    EndDate: "",
    Location: "",
    cordinates: "",
    FacilityID: "",
    informationID: "",
    GroupID: ""
});

const [information, setInformation] = useState({
    InformationID: "",
    Name: "",
    Description: "",
    CreationDate: "",
    isPublic: "",
})

const detailsRef = useRef(null);
const [step, setStep] = useState(1);
const totalStep = 3;
  if (!expanded) return null;3


  function nextStep() {
    if (step < totalStep) {
      setStep(step + 1);}
    }


    function prevStep() {
      if (step > 1) {
        setStep(step - 1);}
      }

      //source: https://github.com/Mediumtutorial/multistep-form/blob/main/src/App.js
const handleInputData = (input, value) => {
  setInformation((previous) => ({
    ...previous,
    [input]: value,
  }));
};


 switch (step) {
    case 1:
      return (
        <div ref={detailsRef} className="size">
            <CloseButton className="close" onClick={() => setExpanded(false)} />
            <DescribeActivity nextStep={nextStep} values={information} handleInputData={handleInputData}/>
        </div>
        );
    }
switch (step) {
    case 2:
      return (
        <div ref={detailsRef} className="size">
            <CloseButton className="close" onClick={() => setExpanded(false)} />
            <LocationTime nextStep={nextStep} prevStep={prevStep} handleInputData={handleInputData} values={information}/>
        </div>
        );
    }

switch (step) {
    case 3:
      return (
        <div ref={detailsRef} className="size">
            <CloseButton className="close" onClick={() => setExpanded(false)} />
            <Publish prevStep={prevStep} handleInputData={handleInputData} values={information} />
        </div>
        );
    }
}

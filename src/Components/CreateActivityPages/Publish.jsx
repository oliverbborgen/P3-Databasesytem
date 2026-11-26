
export default function Publish({values, createValues, }) {
return (
  <div className="publishContent">

    <div className="activityNameRow">
        <h2>{values.Name}</h2>
    </div>
        
     <div className="publicKnap">
        {values.isPublic === true ? "Public" : "Private"}
    </div>
    
    <div className="publishDescription">
        <h4>Description</h4>
        <p>{values.Description}</p>
    </div>

    <div className="publishLocationTime">
        <h4>Location and time</h4>

        <p>Location: {createValues.Location}</p>

        <p>
          Start: {createValues.StartDateTime?.toLocaleString("da-DK")}
        </p>

        <p>
          End: {createValues.EndDateTime?.toLocaleString("da-DK")}
        </p>
    </div>

    </div>
  );
}
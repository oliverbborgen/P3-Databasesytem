import Button from 'react-bootstrap/Button';
import ButtonGroup from 'react-bootstrap/ButtonGroup';
import Dropdown from 'react-bootstrap/Dropdown';
import Image from 'react-bootstrap/Image';
import Container from 'react-bootstrap/Container';
import Col from 'react-bootstrap/Col';
import testImage from '@/assets/LucasTestFoto.png';



export default function LocationTime({ nextStep, prevStep, values, handleInputData }) {
  return (
    <div>
      <div className="activityNameRow">
        <Dropdown  as={ButtonGroup} className="publicKnap">
          <Button variant="primary">
          {values.isPublic === true
            ? "Public" :  "Private"}
          </Button>
          <Dropdown.Toggle split variant="primary" id="dropdown-split-basic" />
          <Dropdown.Menu>
          <Dropdown.Item onClick={() => handleInputData("isPublic", true)}>
            Public
          </Dropdown.Item>
           <Dropdown.Item onClick={() => handleInputData("isPublic", false)}>
              Private
          </Dropdown.Item>    
          </Dropdown.Menu>
        </Dropdown>
        <div>
          <input
          type='text'
          id='ActivityName'
          name='activityName'
          autoComplete='off'
          placeholder='Enter activity name'
          className="formName"
          />
        </div>
      <div className="overblik">
        <h3>Describe Activity</h3>
        <h3 style={{ color: "red" }}>Location and time</h3>
        <h3>Publish</h3>
      </ div>
        </div>  
      <Container>
        <Col xs={6} md={4}>
          <Image src={testImage} rounded />
          </Col>
     </Container>
        <button onClick={prevStep } className="prevButton">
          Prev
        </button>
        <button onClick={nextStep} className="nextButton">
          Next
        </button>
      </div>
  );
}
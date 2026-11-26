import Button from 'react-bootstrap/Button';
import ButtonGroup from 'react-bootstrap/ButtonGroup';
import Dropdown from 'react-bootstrap/Dropdown';
import Container from 'react-bootstrap/Container';
//name, describtion, ispublic

export default function DescribeActivity({values, handleInputData }) {
  return (
    <>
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
            <label htmlFor='description' className="description">
              Description:
            </label>
            <div>
            <textarea
            id='description'
            name='description'
            autoComplete='off'
            value={values.Description}
            placeholder='Enter activity description'
            className="descriptionBox"
            onChange={(e) => handleInputData("Description", e.target.value)}
            />
            </div>
          </div>
    </>
  );
}

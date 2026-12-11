import Button from 'react-bootstrap/Button';
import './Welcome.css'
import logo from '../assets/Images/Checklist.png'

import { useNavigate } from 'react-router-dom';

export default function Welcome() {
  const navigate = useNavigate();


  return (
 
    <div className = "contentContainer">
      <div>
        <h1>Welcome to Checklist!</h1>
        <p>Organized your tasks and weekly responsibilities all in one place! Explore the possibilities today!</p>
      </div>
        
        <div className = "buttonsContainer">
          <Button className = "viewButton" onClick={() => navigate('/toDoList')}>View List</Button>
          <Button className = "addButton" onClick={() => navigate('/addTask')}>Add Task</Button>
        </div>
    </div>
   
  )
}


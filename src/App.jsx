import './App.css'

import {Nav, Navbar, Container} from 'react-bootstrap'; 
import {Routes, Route, Link} from 'react-router-dom';

import Welcome from './components/Welcome';
import ToDoList from './components/ToDoList'
import AddTask from './components/AddTask';
import TaskItemDetails from './components/TaskItemDetails';

import logo from './assets/images/Checklist.png'
export default function App() {

  return (
   <div>
     
        <Navbar data-bs-theme="light" className = "navigationBar" style={{backgroundColor: '#9dc982' }} >
          <Container>
            <Navbar.Brand as={Link} to="/">
              <img className="navbarLogo" src={logo} alt="Check List logo" />
            </Navbar.Brand>
            <Nav className = "me-auto">
             <Nav.Link as={Link} to="/toDoList" className = "navlinks">To Do List</Nav.Link>
             <Nav.Link as={Link} to="/addTask" className = "navlinks">Add Task</Nav.Link>
            </Nav>
          </Container>
        </Navbar>

    <Routes>
        <Route path = "/" element = {<Welcome/>}></Route>
        <Route path = "/toDoList" element = {<ToDoList/>}></Route>
        <Route path = "/addTask" element = {<AddTask/>}></Route>
        <Route path = "/toDoList/:id" element= {<TaskItemDetails/>}></Route>
    </Routes>

      
   </div>
  )
}


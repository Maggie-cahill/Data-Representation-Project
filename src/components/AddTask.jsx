import axios from 'axios';
import {useState} from 'react';
import { useNavigate } from 'react-router-dom';

import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import './AddTask.css'

export default function AddTask() {
  const [title, setTitle] = useState(''); 
  const [category, setCategory] = useState('education');
  const [deadline, setDeadline] = useState('');
  const [priority, setPriority] = useState('medium');

  const navigate = useNavigate();
  
  const submitTask = (e) => {
    e.preventDefault();
   
    const task = {
      "title": title,
      "category": category,
      "deadline": deadline,
      "priority": priority,
      "status": 'incomplete',
    };

    axios.post('http://localhost:4000/api/taskList', task)
      .then((res) => {
        console.log(res.data);
        setTitle("");
        setCategory("");
        setDeadline("");
        setPriority("");
        navigate("/ToDoList")
      })
      .catch((err) => console.log(err));
  };

  return (
   <div className = "addContainer">
      <Form onSubmit = {submitTask} className = "addTaskForm">
        <h1 className = "formTitle">Create a New Task</h1>
        <Form.Group className="mb-3" controlId="taskTitle">
          <Form.Label>Title</Form.Label>
          <Form.Control type="text" placeholder="Enter Title" value={title} onChange={(e) => setTitle(e.target.value)} required/>
        </Form.Group>
    
        <Form.Group className="mb-3" controlId="taskCategory">
          <Form.Label>Category</Form.Label>
          <Form.Select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="education">Education</option>
            <option value="work">Career</option>
            <option value="home">Home Maintenance</option>
            <option value="finances">Finances</option>
            <option value="health">Health</option>
          </Form.Select>
        </Form.Group>
    
        <Form.Group className="mb-3" controlId="taskDeadline">
          <Form.Label>Due Date</Form.Label>
          <Form.Control type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} required/>
        </Form.Group>
    
        <Form.Group className="mb-3" controlId="taskPriority">
          <Form.Label>Priority</Form.Label>
          <Form.Select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </Form.Select>
        </Form.Group>
    
        <div lassName = "submitButtonContainer">
          <Button type="submit" className = "submitButton">Submit</Button>
        </div>  
      </Form>
   </div>
  )
}


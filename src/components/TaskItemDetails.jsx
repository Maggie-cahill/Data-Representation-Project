import educationIcon from "../assets/images/graduation-cap-solid-full.png";
import homeIcon from "../assets/images/house-solid-full.png";
import healthIcon from "../assets/images/stethoscope-solid-full.png";
import financeIcon from "../assets/images/piggy-bank-solid-full.png";
import workIcon from "../assets/images/briefcase-solid-full.png";
import defaultIcon from "../assets/images/house-solid-full.png";
import backIcon from "../assets/images/angle-left-solid-full.png"
const categoryIcons = {
    Education: educationIcon,
    Home: homeIcon,
    Health: healthIcon,
    Finances: financeIcon,
    Work: workIcon,
}

import './TaskItemDetails.css';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

import { useEffect, useState } from "react";
import {useParams, Link, useNavigate} from 'react-router-dom';
import axios from 'axios';

export default function TaskItemDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [task, setTask] = useState([]);
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
          console.log('effect running, id:', id);

        axios.get(`http://localhost:4000/api/taskList/${id}`)
            .then((response) => {
                console.log(response.data)
                
                setTask(response.data.task);
            })
            .catch((error) => {
                console.log(error);
                  setErrorMessage(error.response?.data?.message || error.message);

            })
            
    }, [id]);


    const deleteTask = (t) => {
        axios.delete(`http://localhost:4000/api/taskList/${id}`)
            .then((res) => {
                navigate('/toDoList');
            })
            .catch((err) => {
                setErrorMessage(error.response?.data?.message || error.message);
            });
    };

    if(errorMessage) {
        return <p>{errorMessage}</p>
    }

    if(!task) {
        return <p>Loading...</p>
    }

  return (
   <div className = "taskItemDetails">
        <div className = "backButton" onClick={() => navigate('/toDoList')}>
            <h3> <img className = "backIcon" src={backIcon}></img>Back to List</h3>
        </div>

        <Card className = "cardElement">
            <Card.Img className = 'imageElement' src={categoryIcons[task.category] || defaultIcon}></Card.Img>

            <Card.Header className = "cardHeader">
                <Card.Title>{task.title}</Card.Title>
            </Card.Header>

            <Card.Body className = "cardBody">
                <div className = "subtextContainer">
                    <Card.Subtitle className = "cardSubtitle">Due Date</Card.Subtitle>
                <p className = "subtext"> {new Date(task.deadline).toLocaleDateString('en-IE', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                })}
                </p> 
                </div>

                <div className = "subtextContainer">
                    <Card.Subtitle className = "cardSubtitle">Category</Card.Subtitle>
                    <p className = "subtext">{task.category}</p>
                </div>

                <div className = "subtextContainer">
                    <Card.Subtitle className = "cardSubtitle">Priority</Card.Subtitle>
                    <p className = "subtext">{task.priority}</p>
                </div>

                <div className = "subtextContainer">
                    <Card.Subtitle className = "cardSubtitle">Status</Card.Subtitle>
                    <p className = "subtext">{task.status}</p>
                </div>

                
                
            </Card.Body>

            <Card.Footer className = "cardFooter">
                <Button className = "cardButton" onClick = {deleteTask}>Delete Task</Button>
            </Card.Footer>

            

        </Card>
    

       
     
     
   </div>
  )
}


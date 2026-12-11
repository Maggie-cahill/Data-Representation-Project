import TaskItem from "./TaskItem";
import "./ToDoList.css";

import { useEffect, useState } from "react";
import axios from "axios";

export default function ToDoList() {
    const [tasks, setTasks] = useState([]);
    const [filterButton, setFilterButton] = useState(false);

    useEffect(() => {
        axios.get('http://localhost:4000/api/taskList')
            .then((response) => {
                setTasks(response.data.tasks);
            })
            .catch((error) => {
                console.log(error);
            });
    }, []);

    const completeTask = (taskId) => {
        axios.put(`http://localhost:4000/api/taskList/${taskId}`, { status: 'complete' })
            .then((response) => {
                setTasks((currentTasks) =>
                    currentTasks.map((task) =>
                        task._id === taskId ? response.data.task : task
                    )
                );
            })
            .catch((error) => {
                console.log(error);
            });
    };
    const sortByDeadline = (taskA, taskB) => new Date(taskA.deadline) - new Date(taskB.deadline);
    const incompleteTasks = tasks.filter((task) => task.status !== 'complete').sort(sortByDeadline);
    const completeTasks = tasks.filter((task) => task.status === 'complete').sort(sortByDeadline);

    return (
        <div>
            <h1>Your To-Do List</h1>

            <div className = "filterButtonsContainer">
                <div className={`filterButton ${!filterButton ? 'filterButtonActive' : ''}`} onClick={() => setFilterButton(false)}>
                    <h2 className = "filterButtonText">To Do</h2>
                </div>

                <div className={`filterButton ${filterButton ? 'filterButtonActive' : ''}`} onClick={() => setFilterButton(true)}>
                    <h2 className = "filterButtonText">Completed Tasks</h2>
                </div>

            </div>

            <div className="choreList">
                {filterButton == false && (
                    <>
                   { incompleteTasks.map((task) => (
                        <TaskItem task={task} key={task._id} onComplete={completeTask} />

                        
                    ))}
                    <br></br>
                    {incompleteTasks.length === 0 && <h2 className = "caughtUpText">All caught up!</h2>}
                    </>
                )}

                {filterButton == true && (
                    completeTasks.map((task) => (
                        <TaskItem task={task} key={task._id} onComplete={completeTask} />
                    ))
                )}
                
            </div>

            
        </div>
    );
}
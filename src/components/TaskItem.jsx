import educationIcon from "../assets/images/graduation-cap-solid-full.png";
import homeIcon from "../assets/images/house-solid-full.png";
import healthIcon from "../assets/images/stethoscope-solid-full.png";
import financeIcon from "../assets/images/piggy-bank-solid-full.png";
import workIcon from "../assets/images/briefcase-solid-full.png";
import defaultIcon from "../assets/images/graduation-cap-solid-full.png";

import { Link } from "react-router-dom";

import './TaskItem.css';

const categoryIcons = {
    education: educationIcon,
    home: homeIcon,
    health: healthIcon,
    finances: financeIcon,
    work: workIcon,
}

export default function TaskItem(props) {
    const handleCircleClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        props.onComplete(props.task._id);
    };

    return (
        <Link to={`/toDoList/${props.task._id}`} className="task-item-link">
            <div className="taskItemsContainer">
                <div className="taskItem">
                    <div className="imageContainer">
                        <img
                            className="categoryIcon"
                            src={categoryIcons[(props.task.category || '').toLowerCase()] || defaultIcon}
                        />
                    </div>

                    <div className="taskDetails">
                        <h2 className="itemTitle">{props.task.title}</h2>
                        <p>{new Date(props.task.deadline).toLocaleDateString('en-IE', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                        })}</p>
                    </div>
                
                {props.task.status == "incomplete" && (
                    <div className="circle" onClick={handleCircleClick}></div>
                )
                }

                </div>
            </div>
        </Link>
    );
}
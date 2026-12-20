import React from "react"
import { useState } from "react"
import styles from "./reactfundamental.module.css"
function TodoList()
{
    const [isAddingTask , setIsAddingTask] = useState(false);
    const [task , setTask] = useState([]);

    function addTask()
    {
          setIsAddingTask(true);
          
    }

    function handleSubmitTask()
    {
        
    }
  

    return(
        <>
           <div className= {`${styles["flex"]}`} >
           {!isAddingTask ? (<div>
                <button  onClick={addTask} >Add Task</button>
            </div>): (
                <div>
                <button>Submit Task</button>
            </div>
            )} 
            {isAddingTask &&(
            <div className= {`${styles["flex"]}`} >
                
                <input placeholder="task name" ></input>
                 <input placeholder="task description" ></input>
            </div>
            )}
            <div>
                <button>Delete Task</button>
            </div>
            <div>
                <button>Mark as Complete</button>
            </div>
        </div>
        </>
     
    )
}

export default TodoList;
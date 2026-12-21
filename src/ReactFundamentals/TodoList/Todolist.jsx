import React from "react"
import { useState } from "react"
import Card from "./component/Card";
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
        
        <Card
        title="Learn React"
        priority="high"
        timeline="today"
        markasCompleted="true"
        
        >

        </Card>
       
           
        </>
     
    )
}

export default TodoList;
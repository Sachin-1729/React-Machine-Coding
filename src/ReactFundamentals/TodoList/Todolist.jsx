import React from "react"
import { useState } from "react"
import Card from "./component/Card";

import Chip from "./component/Chip";
import Modal from "./component/Modal";

function TodoList() {
    const [isAddingTask, setIsAddingTask] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [priority , setPriority] = useState("High");
    const [timeline , setTimeline] = useState("Today");
    const [task , setTask] = useState("");
    const [taskList , setTaskList] = useState([]);


   

    function handleSubmitTask() {


          setTaskList((prev)=>{
            return [
                ...prev,
                {
                  id: Date.now(),  
                  task: task,
                  priority:priority,
                  markasCompleted:false,
                  timeline:timeline
                }

            ]
          })

          setIsOpen(false);
     

    }


    function handleDelete(id)
    {  
       
        setTaskList((prev)=>{
            return prev.filter((p)=>{
                return p.id !== id
            })
        })
    }

    function MarkasComplete(id)
    {
        
        setTaskList((prev)=>{
          return prev.map((p)=>{
             if(p.id === id)
             {
                return {
                    ...p,
                    markasCompleted: true
                }
             }

             return p;
          })
        })

    }


    return (
        <>
           

         
          <div style={{display:"flex",

            gap:"30px"
          }}>

            <div>

                    <input  placeholder="Search Task"/>

            </div>

            <div
            style={
                {height:"21px",
                 width:"43px",
                 backgroundColor:"purple",
                 fontSize:"13px",
                 fontWeight:"bold",
                 cursor:"pointer",
                 alignItems:"center",
                display: "flex",
                justifyContent: "center", // Horizontal center
                alignItems: "center"      // Vertical center


            }} 

            onClick={()=>setIsOpen(true)}
            
            >
                +
            </div>

           


          </div>

          <div>
            {isOpen && (
            <Modal
              isOpen={isOpen}
            >
          <div style={{
            display:"flex",
            flexDirection:"column"
          }}>

                   <input
                   onChange={(e)=>setTask(e.target.value)}  
                   
                   placeholder="Enter Task"></input>
          <select
          value={timeline}
          onChange={(e)=>setTimeline(e.target.value)}
          >
            <option value={"Today"}>Today</option>
            <option  value={"Tomorrow"} >Tomorrow</option>

          </select>

          <select  

          value={priority}
          onChange={(e)=>setPriority(e.target.value)}
          
          >
            <option value={"High"} >High</option>
            <option value={"Low"} >Low</option>
          </select>

          <button

         onClick={handleSubmitTask}
          
          >Submit</button>
            
            </div>      
   

            </Modal>)}
          </div>
            
        




            <div style={{display:"flex",
                justifyContent:"start",
                alignItems:"center"
            }}>

                <Chip
                    text={"All"}
                ></Chip>

                <Chip
                    text={"Pending"}
                ></Chip>

                <Chip
                    text={"Completed"}
                ></Chip>

            </div>

            {taskList.map((t , index)=>{
                return (

                <Card
                key={t.id}
                id={t.id}
                title={t.task}
                priority={t.priority}
                timeline={t.timeline}
                markasCompleted={t.markasCompleted}
                onDelete = {handleDelete}
                onMarkasComplete = {MarkasComplete}


            >

            </Card>
                    
                )
            })}

        </>

    )
}

export default TodoList;
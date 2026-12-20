import React from "react";
import { useState } from "react";
import styles from "./reactfundamental.module.css"


function Counter() {

    const [counter, setCounter] = useState(0);
    
    function handleIncrement()
    {
        setCounter((prev)=>{
            return prev+1;
        })
    }

    function handleDecrement()
    {
        setCounter((prev)=>{
            return prev-1;
        })
    }


    return (
        <>
            <div className= {`${styles["flex"]} `}>
                <div>
                    <button onClick={()=>{
                        return handleIncrement()
                    }} >Increment</button>
                </div>  
                <div>
                <button  onClick={()=>{
                    return handleDecrement();
                }} >Decrement</button>
                
                </div>
                <div>
                    <button onClick={()=>{
                        return setCounter(0);
                    }}>Reset</button>
                </div>
                <div>{counter}</div>

            </div>

            


        </>)

}


export default Counter;
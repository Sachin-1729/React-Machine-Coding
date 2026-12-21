import React, { useEffect, useRef, useState } from "react";
import styles from "./card.module.css"

function Card({title , priority , timeline , markasCompleted=false} )
{

    const [showMenu , setShowMenu] = useState(false);
    const ref = useRef(null);

    function handleOutsideClick(event){
        if(!ref.current.contains(event.target))
        {
            setShowMenu(false);
        }
    }

    useEffect(()=>{

       document.addEventListener("mousedown", handleOutsideClick);

         return () => {
    document.removeEventListener("mousedown", handleOutsideClick);
  };

    }, [])

    return (
         <>
     <div className= {`${styles["column"]}`} style={{border:"2px solid black",
        width:"150px"
     }}> 


                <div style={{fontSize:"20px"}} >{title}</div>

                <div className= {`${styles["row"]} `} >
                        <div style={{fontSize:"10px"}} >{timeline}</div>
                        <div style={{fontSize:"10px"}} >{priority}</div>
                           
                           <div style={{fontSize:"10px" ,
                            borderRadius:"50%",
                            background:markasCompleted ? "green":"red",
                            height:"10px",
                            width:"10px"
                           }} >

                    </div>
                        <div 
                         onClick={()=>{
                            setShowMenu((prev)=>{
                               return !prev;
                            })
                     
                         }}
                        style={{
                                cursor: "pointer",
                                fontSize: "22px",
                                width: "20px"
                                }}>

                            ⋮
                    </div>
                 
                  

                </div>
                
             

                
                
            


     </div>

    
          {showMenu && (
                        <div
                        ref={ref}
                        style={{display:"flex",
                            flexDirection:"column",
                            gap:"10px",
                            zIndex:"100",
                            border:"2px solid black",
                            boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                            height:"70px",
                            width:"120px",
                           
                              
                        }}>
                        <button>
                            Complete
                        </button>
                        <button>Delete</button>
                        </div>
                    )}
     </>

    
    

    )
}

export default Card;
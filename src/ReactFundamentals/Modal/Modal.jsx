import { useEffect, useRef, useState } from "react"
import ModalComponent from "./ModalComp"
function Modal()
{
    const [isOpen ,setisOpen] = useState(false);
    const ref = useRef(null);

    function handleClickOutSide(event)
    {
    
  
       if(ref.current && !ref.current.contains(event.target))
       {
        setisOpen(false)
       }
    }

    useEffect(()=>{

        document.addEventListener("mousedown" , handleClickOutSide)

        return(()=>{
            document.removeEventListener("mousedown", handleClickOutSide)
        })
   
    }, [])

    return (<>

    <div 
    
    style={{
        padding:"10px",
        margin:"10px",
    }}
    >

    <button onClick={()=>setisOpen(true)} >Open the modal</button>

    </div>
    <ModalComponent
    ref={ref}
    isOpen={isOpen}
    setisOpen={setisOpen}
    >

    </ModalComponent>
    
  
    </>)
}


export default Modal
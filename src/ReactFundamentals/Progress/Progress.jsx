import { useEffect, useRef, useState } from "react";

function Progress()
{
    const ref = useRef(null);
    const progressref = useRef(0);
    const[progressValue , setProgressValue] = useState(0);
    const[start , setStart] = useState(false);

 const timer = useRef(null);



    function IncreaseWidth()
    {
          
            return function()
            { 
               
               if(progressref.current < 100 )
                {       
                        
                        progressref.current =progressref.current + 1;
                        setProgressValue(progressref.current)
                        ref.current.style.width = `${progressref.current}%`
               }
              
               
            }
    }

    function ResetProgress()
    {
        ref.current.style.width = `${0}%`
       progressref.current =0;
        setStart(false)
        setProgressValue(0);
        clearInterval(timer.current)
    }



  


  function handleStart()
  {
    const getProgress = IncreaseWidth();
    
   timer.current  = setInterval(() => {       
      getProgress()
    }, 100);

  }

  function handlePause()
  {
    clearInterval(timer.current)
  }



  

    return(
    <>

    <div style={{
        display:"flex",
        flexDirection:"column",
        justifyContent:"center",
        alignItems:"center",
        gap:"10px"
    }}>
        <div>{progressValue}%</div>

        <div

       
        
        style={{
            width:"337px",
            height:"20px",
            border:"1px solid black",
            borderRadius:"10px"
        }}
        >
            <div
               ref={ref}
              style={{
                backgroundColor:"red",
                height:"20px",
                width:"0%",
                borderRadius:"10px"
              }}

            >

            </div>

        </div>

        <div><button onClick={()=>ResetProgress()}>Reset</button></div>
     
     
    { progressref.current< 100 && (    <div>
            <button  onClick={()=>{
            if(start)
            {
                setStart(false);
                handlePause();
            }
            else{
                setStart(true);
                handleStart();
            }
        }}  >

            
           <div>
                     {start? (<span>Pause</span>) :(<span>Start</span>)}
            </div>
          
            </button></div>)}
    </div>

    
    
    </>)
}

export default Progress;
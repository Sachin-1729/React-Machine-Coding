import { useState } from "react"

function Rating()
{ 
  const [rating , setRating] = useState(null);

    return(
    <>
    <div style={{
        display:"flex",
        flexDirection:"row",
        justifyContent:"center",
        alignItems:"center",
        gap:"5px",
        margin:"30px",
       
    }}>
         {Array(5).fill().map((item , index)=>{
        return(
            <div
            onClick={()=>{
                setRating(index)
            }}
            style={{
              
                height:"20px",
                width:"20px",
                color: (index <= rating && rating != null) ? "red": "orange"
            }}
            >
                {(index <= rating && rating != null)?(<span>★</span>):(<span>☆</span>)}

            </div>
        )
    })}

  

    </div>

    <div>
        <button onClick={()=>setRating(null)} >Reset</button>
    </div>

   
    
    </>)
}

export default Rating;
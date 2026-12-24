import { useEffect, useState } from "react"

function Rating()
{ 
  const [rating , setRating] = useState(null);
  const[count , setCount] = useState(()=>{
    console.log("Render");
    return 0;
  })

  function callMewhenIGo()
  {
    console.log("I go")
  }

  useEffect(()=>{
   console.log("rending in the use effect")

   return(()=>{
    callMewhenIGo()
   })
  },[])
console.log("render the comp")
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
            key={index}
            onClick={()=>{
                setRating(index)
            }}
            style={{

                cursor:"pointer",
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
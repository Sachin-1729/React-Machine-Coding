function Steps({currentStep})
{

<h1>Job Application</h1>

    return(<>

    <div style={{
        display:"flex",
        flexDirection:"row",
        justifyContent:"center",
        alignItems:"center",
        gap:"9px"
    }}  >

        {Array(4).fill(null).map((i , index)=>{
            
            return(
                 <div 
        style={{
            height:"5px",
            width:"150px",
            backgroundColor: currentStep >= (index+1) ? "green" : "gray"
        }}
        
        >
          {currentStep >= (index+1) && (<p>Step:{index +1}</p>)}
        </div>
            )
        })}
       
      
    </div>
    </>)
}

export default Steps;
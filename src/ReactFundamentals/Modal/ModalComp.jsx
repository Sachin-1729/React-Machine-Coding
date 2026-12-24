function ModalComponent({ref, isOpen , setisOpen})
{  
   
    if(!isOpen)
    {
        return null;
    }

    return (<>
       
       <div style={{
            
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000
       }}>
       
        <div 
         ref={ref} 
        style={{
            width: "40%",
            backgroundColor: "white",
            border: "1px solid black",
            padding: "20px",
 
        
       }}>
         
         <div> <h1>I am the modal</h1></div>
        <div style={{
            width:"30px",
            height:"30px",
            backgroundColor:"red",
            borderRadius:"50%",
            cursor:"pointer",
            display:"flex",
            alignItems:"center",
            justifyContent:"center"
        }} onClick={()=>setisOpen(false)}  >X</div>


        </div>
 
     

       </div>
    
    
    </>)
}

export default ModalComponent
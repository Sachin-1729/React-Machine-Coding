import { useState } from "react"
function Tabs()
{  
    const [activeId , setActiveId] = useState("1");
  
    const tabs = [
        {
            id:"1",
            subject:"React",
             content: "React is a JavaScript library for building user interfaces."
     
        },
        {
            id:"2",
            subject:"CSS",
            content: "CSS is used to style HTML elements."
        
        },
        {
            id:"3",
            subject:"Javascript",
            content: "JavaScript is a programming language."
        
        }
    ]

    const activeContent = tabs.find((t)=>{
        return t.id == activeId
    })


    return (
    <>

    <div style={{display:"flex",
        flexDirection:"row",
        justifyContent:"center",
        alignItems:"center",
        gap:"20px",
        cursor:"pointer"
    }}>
        {tabs.map((m)=>{
            return ( <div

            onClick={()=>{
                setActiveId(m.id)
            }}

            style={{
                display:"flex",
                height:"40px",
                width:"70px",
                backgroundColor: activeId === m.id ? "green": "red",
                justifyContent:"center",
                alignItems:"center"
            }}
             key={m.id}
             >

                
                {m.subject}
                
                
                </div>)

        })}
       
    </div>

    <div style={{display:"flex", justifyContent:"center" }}>
        <h1>{activeContent.content}</h1>

    </div>


    
    
    </>
    )
}

export default Tabs
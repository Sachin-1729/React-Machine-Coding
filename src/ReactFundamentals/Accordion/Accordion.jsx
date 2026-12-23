import { useState } from "react";

const content = [
    {
        id: 1,
        title: "What is React?",
        description: "React is a JavaScript library used to build dynamic and interactive user interfaces. It allows developers to create reusable UI components."
    },
    {
        id: 2,
        title: "What are React components?",
        description: "Components are independent and reusable pieces of UI. They help divide an application into smaller, manageable parts."
    },
    {
        id: 3,
        title: "What is JSX?",
        description: "JSX stands for JavaScript XML. It allows developers to write HTML-like syntax inside JavaScript, making UI development easier and more readable."
    },
    {
        id: 4,
        title: "What is the Virtual DOM?",
        description: "The Virtual DOM is a lightweight representation of the real DOM. React uses it to calculate changes and efficiently update the actual DOM."
    }
];


function Accordion()
{
 
    const [active , setActive] = useState(null);

   
    return (
    <>
       {content.map((c)=>{
            return (
                <div
                    key={c.id}
                    style={{
                            height:active == c.id  ? "auto":"50px",
                           overflow: "hidden",
                            border:"1px solid black",
                            margin:"10px",
                            display:"flex",
                            flexDirection:"column",
                                                      
                          
                        }}

                >
                      <div 

                
                      onClick={()=>{
                      

                       setActive((prev)=>{
                           if(prev == null || prev !== c.id)
                           {
                            return c.id;
                           }
                           else{
                            return null;
                           }
                       })

                      }}
                      
                      style={{
                        display:"flex",
                        flexDirection:"row",
                        justifyContent:"space-between",
                        alignItems:"center",
                        gap:"10px",
                        cursor:"pointer"
                      }}>
                        <div><h2>{c.title}</h2>
                        
                        
                        </div>
                        <div 
                      
                        >{active== c.id  ? (<span>-</span>):(<span>+</span>)}</div>
                      </div>
                    
            {active === c.id && (
                <div>
                    <h4>{c.description}</h4>
                </div>
)}
                
                </div>
          
            )
       })}
        <div></div>
    
    </>
    )
}

export default Accordion
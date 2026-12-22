import { useEffect, useRef, useState } from "react";

function ShowMore()
{
    
const ref = useRef(null);
const [expanded, setExpanded] = useState(false);
const [hasOverflow, setHasOverflow] = useState(false);



 useEffect(() => {

        const element = ref.current;

        console.log("Visible height client hight actually the given by style:", element.clientHeight);
        console.log("Total height element actual height:", element.scrollHeight);

        if (element.scrollHeight > element.clientHeight) {
           setHasOverflow(true);
        }

    }, []);

    console.log(hasOverflow)

    return (
    <>

     <div
    

     

     
     >
        <div>
    <h3>About React</h3>
        <p    style={{
        width:"150px",
        height: expanded ? "auto" : "90px",
        overflowY:"hidden"
     }} ref={ref}>React is a JavaScript library used for building user interfaces. It allows developers to create reusable components and manage application state efficiently. React uses a virtual DOM to optimize UI updates and provides powerful features for building modern web applications.

React also supports hooks, component composition, and declarative programming, making it easier to build complex applications.</p>


        </div>

     </div>

     {hasOverflow && (
    <button onClick={()=>setExpanded((p)=>!p)} >
        {expanded?"Show less":"Show More"}
    </button>
)}
    
    </>
    )

}

export default ShowMore;
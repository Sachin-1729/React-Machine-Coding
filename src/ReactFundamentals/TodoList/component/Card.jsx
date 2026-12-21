import React, { useEffect, useRef, useState } from "react";



function Card({ id,title, priority, timeline, markasCompleted = false  , onDelete , onMarkasComplete}) {

    const [showMenu, setShowMenu] = useState(false);



    const ref = useRef(null);

    function handleOutsideClick(event) {
        if (ref.current && !ref.current.contains(event.target)) {
            setShowMenu(false);
        }
    }

    

    useEffect(() => {

        document.addEventListener("mousedown", handleOutsideClick);

        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
        };

    }, [])

    return (
        <>

            <div
                style={{
                    display: "flex",
                    flexDirection: "row",
                    border: "1px solid black",
                    borderRadius: "2%",
                    alignItems: "center",
                    width: "201px",
                    padding: "10px",
                    justifyContent: "space-between",
                    backgroundColor: "#f8f8f8",
                    margin:"20px"
                }}
            >

                <div
                    style={{
                        height: "10px",
                        width: "10px",
                        backgroundColor: markasCompleted ? "green" : "red",
                        borderRadius: "50%"
                    }}
                >
                </div>



                <div style={{
                }}>
                    <div>{title}</div>
                    <div style={{
                        display: "flex",
                        flexDirection: "row",
                        gap: "5px",
                        fontSize: "10px",

                    }} >
                        <div>{timeline}</div>
                        <div>.</div>
                        <div>{priority}</div>
                    </div>

                </div>


                <div
                 ref={ref}
                >

                    <div
                        style={{ cursor: "pointer" }}

                        onClick={() => setShowMenu(true)}

                    >
                        ⋮
                    </div>

                    {showMenu && (<div
                        style={{
                            position: "relative"
                        }}

                    >

                        <div

                            style={{
                                position: "absolute",
                                bottom: "-30px",


                            }}

                        >

                            <div>
                                <button 
                                
                                onClick={()=>onMarkasComplete(id)}
                                
                                >Mark as Complete</button>
                                <button 
                                
                                onClick={()=>onDelete(id)}
                                
                                
                                >Delete</button>
                            </div>



                        </div>


                    </div>)}



                </div>







            </div>









        </>




    )
}

export default Card;
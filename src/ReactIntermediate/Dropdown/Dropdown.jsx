import { useState } from "react";

function Dropdown({ isMultiSelect=true, selectedOption, setSelectedOption, options }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <h2>Selected Technologies</h2>
      <h3>{isMultiSelect ? "MultiSelect": "SingleSelect"}</h3>

 
      <div
        onClick={() => setIsOpen(prev => !prev)}
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "10px",
          cursor: "pointer",
          border: "1px solid gray",
          padding: "10px",
          width: "auto"
        }}
      >
    
        <div style={{
          display: "flex",
          flexDirection: "row",
          gap: "10px"
        }}>
          {selectedOption.map(s => (
            <div key={s.id}>{s.name}</div>
          ))}
        </div>

        <span>{isOpen ? "-" : "+"}</span>
      </div>

   
      {isOpen && (
        <div 
        style={{
             marginTop:"10px",
             height:"240px",
                   overflowY:"scroll"
        }}
         
        >
          {options.map(option => (
            <div   
            
            onClick={(e)=>{
                  e.stopPropagation();
                if(isMultiSelect)
                {  
                    const alreadySelected = selectedOption.some((s)=>{
                              return s.id == option.id
                    })
                    if(alreadySelected)
                    {
                         setSelectedOption((prev)=>{
                            return prev.filter((p)=>{
                                return p.id != option.id
                            })
                         })
                    }
                    else{

                           setSelectedOption((prev)=>[...prev , {id:option.id , name:option.name}])

                    }
                 

                }
                else{
                    setSelectedOption((prev)=>[{id:option.id , name:option.name}])
                    setIsOpen(false)
                }
            }}
            
            style={{
            display:"flex",
            flexDirection:"column",
            padding:"10px",
            width:"inherit",
            border: "1px solid gray",
            cursor:"pointer",
            backgroundColor: selectedOption.some(
    (s) => s.id === option.id
  ) ? "lightgray" : "white"
      

           
          }}   key={option.id}>
              {option.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dropdown;
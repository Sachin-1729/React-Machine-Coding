function Chip({text , isSelected , SearchFileter})
{
    return (<>

    <div  
    
    style={{
      backgroundColor: isSelected ? "yellow": "white",
      height:"30px",
      width:"70px",
      cursor:"pointer"
    }}

    onClick={SearchFileter}
    
    >
        {text}
    </div>
    
    
    </>)
}


export default Chip
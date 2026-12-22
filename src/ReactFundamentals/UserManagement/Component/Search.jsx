function Search({handleSearch})
{
    return(
    <>
        <div style={{
            display:"flex",
            justifyContent:"space-between",
            alignItems:"center",
            border:"2px solid black",
            width:"211px",
            height:"30PX",
         
        }}>
            <span>🔍</span>
            <input 
            onChange={(e)=>{handleSearch(e.target.value)}}

            style={{
                border:"none",
                boxShadow:"none",
                 outline: "none"
            }} placeholder="Search users by name..."></input>
        </div>
    
    
    </>
    )
}

export default Search
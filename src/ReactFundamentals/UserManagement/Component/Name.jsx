function Name({firstName , middleName , lastName , email})
{
    return(<>
    
    <div
      style={{
        display:"flex",
        flexDirection:"row",
        gap:"10px",
        justifyContent:"start",
        alignItems:"center",
        padding:"10px",
        margin:"5px"
      }}
    >
        <div 
        
        style={{
            width:"35px",
            height:"35px",
            borderRadius:"50%",
            backgroundColor:"yellow",
            display:"flex",
            flexDirection:"row",
            alignItems:"center",
            justifyContent:"center"
        }}
        
        >{firstName[0]}</div>
        <div>
            <div>
                {firstName!=""?firstName:null} {middleName!=""?middleName:null} {lastName!=""?lastName:null}
            </div>
            <div>
                {email}
            </div>
        </div>
    </div>
    
    </>)
}

export default Name;
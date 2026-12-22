import { useEffect, useState } from "react"
import Search from "./Component/Search"
import { users } from "./userdata"
import Name from "./Component/Name";
function Users()
{

    const[userList , setUserList] = useState([]);

    useEffect(()=>{

        setUserList(users.users);

    }, [])

    function handleSearch(name)
    {
        console.log(name)
        if(name !="")
        {
               setUserList((prev)=>{
               return (prev.filter((p)=>p.firstName?.toLowerCase().includes(name.toLowerCase()) ||
                  p.lastName?.toLowerCase().includes(name.toLowerCase()) ||
            p.maidenName?.toLowerCase().includes(name.toLowerCase())
            
            )
            )
        })

        }
        else{
              setUserList(users.users);
        }
     
    }

  
    return (<>
    
    <div>
        <h1>User Directory</h1>
    </div>

    <Search
    handleSearch={handleSearch}
    ></Search>

    <h4>{userList.length} USERS</h4>

    <div
    style={{
        height:"400px", 
        overflowY:"scroll",
        backgroundColor:"orange",
        width:"50%",
        padding:"40px"
    }}
    >

        <div>
        {userList.length > 0 ? (userList.map(({id , email , firstName , lastName , maidenName})=>{
        return(<Name
        key={id}
        email={email}
        firstName={firstName}
        lastName={lastName}
        middleName={maidenName}       
        >

        </Name>)
    })): (<>Not matched</>)}

        </div>




    </div>





    
    </>)
}

export default Users
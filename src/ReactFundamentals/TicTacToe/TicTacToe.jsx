import { useState } from "react"

function TicTacToe()
{
   
   const [board, setBoard] = useState(Array(9).fill(null));
   const [turn , setTurn] = useState("X");


  

   function playturn(turn , index)
   {
    
    if(board[index] !== null)
    {
        return;
    }
  
   
    setBoard((prev)=>{
        const updatedBoard = [...prev];
        updatedBoard[index] = turn;
        return updatedBoard;
    })
    setTurn((prev)=>{
        if(prev == "X")
        {
            return "O"
        }
        else{
            return "X";
        }
    })
   }

   console.log(board)

    

    return (<>
      
      <h1>Tic Tac Toe</h1>

      <h3>Player Turn: {turn}</h3>


      
      <div
      style={{
        display:"grid",
        justifyContent:"center",
     
        gridTemplateColumns:"50px 50px 50px",
        gap:"10px"
      }}
      
      >

        {board.map((b , index)=>{
            return(
                <div
                onClick={()=>{
                    playturn(turn , index);
                }}
                style={{
                    height:"50px",
                    width:"50px",
                    backgroundColor:"yellow",
                    cursor:"pointer",
                    display:"flex",
                    justifyContent:"center",
                    alignItems:"center"
                }}
                >
                    {b}

                </div>
            )
        })}


        
      </div>
    
    </>)

}

export default TicTacToe
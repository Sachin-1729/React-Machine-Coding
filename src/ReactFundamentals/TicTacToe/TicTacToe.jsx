import { useState } from "react"

function TicTacToe()
{
   
   const [board, setBoard] = useState(Array(9).fill(null));
   const [turn , setTurn] = useState("X");
   const [winner , setWinner] = useState(null); 
   const [draw , setDraw] = useState(null);
   const winningPatterns = [ 
    // Horizontal
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    // Vertical
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    // Diagonal
    [0, 4, 8],
    [2, 4, 6]
];

function resetGame() {
    setBoard(Array(9).fill(null));
    setTurn("X");
    setWinner(null);
    setDraw(false);
}

   function checkWinner(turn , updatedBoard)
   {  
   
    for(let i = 0; i < winningPatterns.length; i++ )
    {
        const pattern = winningPatterns[i];

        const isWin = pattern.every((i)=>{
            return updatedBoard[i] == turn;
        })

        if(isWin)
        {   
            setWinner(turn)
            return true;
        }
    }
     
    
   }

   function checkDraw(updatedBoard)
   {
   
       const isDraw = updatedBoard.every((i)=>{
           return   i !== null;
       })

       if(isDraw )
       {  
        setDraw(true);
          return true;
       }
   }
  

   function playturn(turn , index)
   {
    
    if(board[index] !== null || winner)
    {
        return;
    }

     const updatedBoard = [...board];
        updatedBoard[index] = turn;
        setBoard(updatedBoard)

   

  const isWin =  checkWinner(turn , updatedBoard);

  if(isWin)
  {
    return;
  }


  checkDraw(updatedBoard)





 

    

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

 

    

    return (<>
      
      <h1>Tic Tac Toe</h1>

      <h3>Player Turn: {turn}</h3>

      <h2>Winner: {winner}</h2>

      {draw ?  (<h1>"Draw"</h1>): (null)}

      <button onClick={()=>resetGame()} >Reset</button>


      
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
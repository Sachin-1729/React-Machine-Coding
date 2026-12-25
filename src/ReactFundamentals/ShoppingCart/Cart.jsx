function Cart({ref, setIsopen, isOpen , cartItem , handleCart})
{

  if(!isOpen)
  {
    return null;
  }

    return(<>
    

      <div
      

      style={{
           backgroundColor: "rgb(0 , 0 , 0 , 0.5)",
            zIndex:1000,
            position: "fixed",
            top: 0,
            left: 0,
            display:"flex",
            justifyContent:"center",
            alignItems:'center',
            width: "100vw",
            height: "100vh", 
      }}
      
      
      >
      
        <div

        ref={ref}
         
         style={{
            display:"flex",
            flexDirection:"column",
            gap:"10px",
          

         }}
        
        >
            <>
              <button onClick={()=>setIsopen(false)} >Close</button>
            
            
            </>
            {cartItem.map((c)=>{

                return (
                    <div
                    key={c.id}
                    style={{
                        display:"flex",
                        flexDirection:"row",
                        gap:"20px",
                         backgroundColor: "white",
                    }}
                    
                    > 
                    <div>
                      <img  
                      
                      style={{
                        width:"70px",
                        height:"80px"
                      }}
                      
                      src={c.image} alt={c.title}/>
                       <h3>{c.price}</h3>
                    </div>
                    <div>

                    </div>
                      <h3>Quantity: {c.quantity}</h3>
                      <button onClick={()=>handleCart(c , "remove")}>Remove</button>
                      <button onClick={()=>handleCart(c , "reduce")} >-</button>
                      <button onClick={()=>handleCart(c , "add")} >+</button>
                    
                    </div>
                )

            })}

        </div>
      </div>
    </>)
}

export default Cart;
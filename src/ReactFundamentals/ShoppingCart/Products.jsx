import React from "react"
function Products({products , setCartItem , cartItem , handleCart})
{
  

    return(<>

  <div
    style={{
       
    }}
  >
    <div
      
      style={{
        position:"fixed",
        top:0,
        left:0,
     
      }}
    >
              <h1>Shopping Cart</h1>

    </div>
 

  </div>
 

    <div
    
    style={{
        display:"grid",
        gridTemplateColumns:`repeat(2 , 1fr)`,
        backgroundColor:"rgb(0 , 0 , 0 , 0.3)",
     
    }}
    >

        {products.map((p)=>{
            return(
            <React.Fragment
            key={p.id}
            >

            <div

            style={{
                display:"flex",
                flexDirection:"column",
                gap:"10px",
                padding:"10px",
                backgroundColor:"white",
                border:"1px solid black",
                borderRadius:"40px",
                margin:"20px"        
                
            }}
            
            >
                <div>
                   <img
                    style={{
        width: "100%",
        height: "200px",
        objectFit: "contain"
    }}
                   
                   src={p.image} alt={p.title} />

                </div>
                <div>
                    <p>{p.description}</p>
                    
                </div>
                <div>Price: {p.price}</div>

                <div>

                    {cartItem.some((cart)=>{
                        return cart.id == p.id
                    })  ? "Added":( <button  
                    
                        style={{
                            cursor:"pointer"
                        }}
                    
                    onClick={()=>handleCart(p , "add")} >Add to cart</button>)}
                   
                </div>

            </div>
            
            
            </React.Fragment >)
        })}

    </div>


    </>)
}

export default Products
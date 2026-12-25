import { useEffect, useRef, useState } from "react";
import Products from "./Products";
import Cart from "./Cart";

function ShoppingCart()
{
    const[products , setProduct] = useState([]);
    const[cartItem , setCartItem] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isOpen , setIsopen] = useState(false);
    const ref = useRef(null);

    function fetchProducts()
    {
       const url = "https://fakestoreapi.com/products"
       setLoading(true)
       fetch(url).then((response)=>{
             return response.json();
       }).then((data)=>{
            setProduct(data);
       })
       .catch((er)=>{
        console.log(er , "error in resoponse")
       }).finally(()=>{
        setLoading(false)
       })
    }

    function handleCart(product  , action)
    {  

      const existingProduct = cartItem.find((c)=>{
            
        return c.id == product.id;
      })

      if(action == "add")
      {
          if(!existingProduct)
      {

          setCartItem((prev)=>{
         return[
            ...prev,
            {
                id:product.id,
                title: product.title,
                quantity:1,
                image: product.image
            }
         ]
      })

      }
      else{
         const updatedObject = {
            ...existingProduct,
            quantity:existingProduct.quantity+1
         }

         setCartItem((prev)=>{
           
            return prev.map((p)=>{
                if(p.id == product.id)
                {
                    return{
                        ...updatedObject
                    }
                }
                else{
                    return p;
                }
            })
         })
      }

      }

      if(action == "remove")
      {
           const filteredProduct = cartItem.filter((c)=>{
                    return c.id != product.id
           })

           setCartItem(filteredProduct)
           if(filteredProduct.length == 0)
           {
            setIsopen(false)
           }
          
      }

      if(action == "reduce")
      {  

        setCartItem((prev)=>{
                 return prev.map((p)=>{
                    if(p.id == product.id && p.quantity > 1)
                    {
                        return{
                            ...p,
                            quantity: Number(p.quantity) - 1
                        }
                    }
                    else{
                        return p
                    }
                 })
        })

      }


    

    

    }

    function handleClickOutside(event)
    {
             if(ref.current && !ref.current.contains(event.target))
             {
                setIsopen(false);
             }
    }

    
    useEffect(()=>{
        fetchProducts();
        document.addEventListener("mousedown" , handleClickOutside)

        return(()=>{
            document.removeEventListener("mousedown" , handleClickOutside)
        })
    }, [])


    if(loading)
    {
        return(<>
        <p>Loading...</p>
        </>)
    }


 


    return(
    <>

    <div
    style={{
        display:"flex",
        flexDirection:"row",
        justifyContent:"end",
       
        
    }}
    >

        <div
        
          style={{
                 position:"fixed"
            }}
        >
               <h1
          
            >cart: {cartItem?.reduce((acc , c)=>{
                   return acc + c?.quantity || 0
            }, 0)} items</h1>
           {cartItem.length > 0 && ( <button  onClick={()=>setIsopen(true)} >Open Cart</button>)}

        </div>
         

    </div>



    <Products
    products={products}
    setCartItem={setCartItem}
    cartItem={cartItem}
    handleCart={handleCart}
    >

    </Products>

    <Cart
    cartItem={cartItem}
    isOpen={isOpen}
     handleCart={handleCart}
     ref={ref}
     setIsopen={setIsopen}
    >

    </Cart>
    
    
    </>)
}

export default ShoppingCart;
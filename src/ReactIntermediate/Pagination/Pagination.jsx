import productList from "./Data"
import { useEffect, useState } from "react"

function Pagination()
{
    const[products , setProduct] = useState([]);
    const limit = 8;
    const[currentPage , setCurrentPage] = useState(1);
    const totalPage = productList.length / limit

   

    useEffect(()=>{

        const firstEightProduct = [];
        let start =  limit*(currentPage - 1)
        let end = limit*currentPage
     
        for(let i = start; i < end; i++)
        {  
            if(productList[i])
            {
                   firstEightProduct.push(productList[i]);
                

            }
         
        }
        setProduct((prev)=> firstEightProduct);

    }, [currentPage])

    return(
        <div>
            <h3>Pagination</h3>

            <div
            style={{
                display:"grid",
                gridTemplateColumns:"1fr 1fr",
                margin:"30px",
                padding:"20px"
            }}
            >

                {products.map((product)=>{
                     
                     return(<div
                     key={product.id}
                     style={{
                        border:"1px solid black",
                        margin:"10px",
                        overflow:"hidden",
                        padding:"10px"
                     }}
                     >
                        <img style={{height:"70px" , width:"70px"}} src={product.images}/>
                        <h3>{product.title}</h3>
                        <p>{product.description}</p>

                     </div>)
                })}


            </div>

            <div
            style={{
                display:"flex",
                flexDirection:"row",
                justifyContent:"space-around",
                alignItems:"center"
            }}
            >
               
              {currentPage > 1 && ( <button onClick={()=>{
                    if(currentPage > 1)
                    {
                        setCurrentPage((prev)=>prev-1)
                    }
                }} >Prev</button>
            )}  
                    { currentPage < totalPage && ( <button onClick={()=>{
                    if(currentPage < totalPage)
                    {
                        setCurrentPage((prev)=>prev+1)
                    }
                }} >Next</button>
            )}  
            </div>
            <div>
                <span>Showing: { limit*(currentPage - 1) + 1} to {Math.min(limit * currentPage, productList.length)}</span>
            </div>

        </div>
    )
}

export default Pagination
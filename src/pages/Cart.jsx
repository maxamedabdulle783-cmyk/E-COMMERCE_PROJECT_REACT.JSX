import { useDispatch, useSelector } from "react-redux";
import {Removecart}from "../Redux/Reducer/Cart"
import { GiTotem } from "react-icons/gi";



function Cart(){
 const Cartvalue= useSelector((state)=>state.productcart.cartItems)
 const DIspatch = useDispatch();

 const handleRemove =(itemindex) => {
    DIspatch(Removecart(itemindex))
 }
 const cartItem= useSelector((state)=>state.productcart.cartItems)

  const totalprice=cartItem.reduce(
    (total,product)=>total+ Number(product.price),
    0


  )

    return(
    
    <>
     <h1 className="text-center font-bold  pt-5">Add to Cart</h1>
           
           {
            Cartvalue.map((product , index)=>{
                return(
                    <div>
                <div className="flex gap-40 border border-black w-[990px] h-[340px] mt-10 ml-30 rounded-[20px]">
                <img className="w-[300px] h-[300px] rounded-[20px] ml-5 mt-5 " src={product.photo} alt="" />
                <div className="pt-40 flex gap-5">
                 <h1 className=" text-2xl font-bold pt-1"> macbook</h1>
               <p className=" pt-2 text-xl pl-4"> price: ${product.price}</p>
              <button onClick={()=> handleRemove(index)} className=" w-[90px] h-[40px] bg-blue-400 text-white rounded-[20px] text-center ml-2">Remove</button>

        </div>
        </div>


                    </div>
                )
            })
         }


     

       <div className="w-[1000px] mt-5 ml-30">
        <hr />
        <p className="mt-4 text-4xl">Total:${totalprice}</p>
     </div>


    </>

    )
} 
export default Cart
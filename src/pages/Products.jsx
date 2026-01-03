import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTocart } from "../Redux/Reducer/Cart";

function Products({ data }) {
  const [Search, setSearch] = useState("");
  const DIspatch=useDispatch()



  // 🔍 Search Filter
  const filteredProducts = data.filter((product) =>
    product.Name.toLowerCase().includes(Search.toLowerCase())
  );

  return (
    <>
      <h1>products</h1>

      {/* 🔍 Search – KOR */}
      <input type="text"placeholder="Search products..."value={Search}onChange={(e) => setSearch(e.target.value)}className="w-full max-w-md mx-auto block mb-10 px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"/>

      <div className="grid grid-cols-3">
        {filteredProducts.map((product) => (
          <div key={product.id} className="w-[360px] h-[360px] rounded-[10px] mt-10 ml-10 mb-20"> <img className="w-[300px] h-[300px] rounded-[10px]" src={product.photo}alt=""/>

            <div className="flex gap-20 pt-5 w-[300px]">
              <h1 className="text-2xl font-bold">{product.Name}</h1>
              <p className="text-xl">price:${product.price}</p>
            </div>

           <button onClick={()=>DIspatch(addTocart(product))} className="w-[300px] h-[50px] text-3xl bg-blue-400 text-white rounded-[10px] mt-[20px] ">Add to Cart</button>

          </div>
        ))}
      </div>
    </>
  );
}

export default Products;

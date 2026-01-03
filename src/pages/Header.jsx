import React from "react"
import { Link } from "react-router-dom"
import { FaShoppingCart } from "react-icons/fa";
import { useSelector } from "react-redux";


function App(){
  const Cartvalue= useSelector((state)=>state.productcart.cartItems)
  return(
  <div className="container mx-auto px-6 py-4 flex justify-between items-center bg-blue-44 text-white bg-blue-500">
    
      {/* Logo */}
      <h1 className="text-xl font-bold"> E-Commerce</h1>

      {/* Desktop menu */}
      <ul className="hidden md:flex gap-5">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/Products">Products</Link></li>
       <li><Link to="/blog">Blog</Link></li>
<li className="relative"><Link to="/Cart" className="relative"><FaShoppingCart className="text-white text-2xl" />
 <span className="absolute -top-2 -right-4  text-white text-xs w-5 h-5 flex items-center justify-center rounded-full" >{Cartvalue.length}</span>
  </Link>
</li>

        
      </ul>
      </div>
  )
}
export default App
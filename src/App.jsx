import React from 'react'
import Header from './pages/Header'
import Home from './pages/Home'
import Products from './pages/Products'
import Blog from './pages/Blog'
import Cart from './pages/Cart'
import { Routes, Route } from "react-router-dom"

  const data =[
    {
      id:1,
      photo:"https://i.pinimg.com/736x/a8/33/7f/a8337f50ffaf22a9f4c350ed63362ec8.jpg",
      Name:"headphones",
      price:"20",
      descrip:"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Necessitatibus, numquam repellendus! Et nihil cumque alias voluptatem, atque unde facere ea.",
    },
    {
      id:2,
      photo:"https://i.pinimg.com/1200x/b7/1e/4a/b71e4ae467dc5fa3de4021409f5f70d9.jpg",
      Name:"hp",
      price:"400",
      descrip:"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Necessitatibus, numquam repellendus! Et nihil cumque alias voluptatem, atque unde facere ea.",
    },
    {
      id:3,
      photo:"https://i.pinimg.com/736x/59/64/b5/5964b5b42f28c6217c595478f1452a0a.jpg",
      Name:"iphone 17 pro max",
      price:"1400",
      descrip:"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Necessitatibus, numquam repellendus! Et nihil cumque alias voluptatem, atque unde facere ea.",
    },
    {
      id:4,
      photo:"https://i.pinimg.com/1200x/10/58/25/1058257a3165f188e05e01d221f43f12.jpg",
      Name:"Nokiyo",
      price:"10",
      descrip:"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Necessitatibus, numquam repellendus! Et nihil cumque alias voluptatem, atque unde facere ea.",
    },
    {
      id:5,
      photo:"https://i.pinimg.com/736x/3a/b1/94/3ab1940b2cba621442abe28e812065cd.jpg",
      Name:"Sacad",
      price:"12",
      descrip:"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Necessitatibus, numquam repellendus! Et nihil cumque alias voluptatem, atque unde facere ea.",
    },
    {
      id:6,
      photo:"https://i.pinimg.com/736x/31/bc/06/31bc061e4a17cbacbee6fcc93f5174c2.jpg",
      Name:"dhago",
      price:"25",
      descrip:"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Necessitatibus, numquam repellendus! Et nihil cumque alias voluptatem, atque unde facere ea.",
    },
    {
      id:7,
      photo:"https://i.pinimg.com/736x/bb/07/8b/bb078b787f3e989738b543e033b6af66.jpg",
      Name:"HP",
      price:"360",
      descrip:"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Necessitatibus, numquam repellendus! Et nihil cumque alias voluptatem, atque unde facere ea.",
    },
    {
      id:8,
      photo:"https://i.pinimg.com/736x/ec/bd/c6/ecbdc6dd6fae8a81f47cfa2b932bc5c6.jpg",
      Name:"samsume",
      price:"160",
      descrip:"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Necessitatibus, numquam repellendus! Et nihil cumque alias voluptatem, atque unde facere ea.",
    },
  ]
function App(){

  return(
  <>
      <Header />
      

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Products" element={<Products data={data} />} />
        <Route path="/Blog" element={<Blog />} />
        <Route path="/cart" element={<Cart />} />


      </Routes>
    </>
  )
}
export default App
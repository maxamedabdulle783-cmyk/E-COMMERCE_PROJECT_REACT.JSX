import { createSlice } from "@reduxjs/toolkit";
const cart= createSlice({
    name:"productcart",
    initialState:{
        cartItems:[]
    },

    reducers:{
        addTocart:(state,action)=>{
            const newData=action.payload;
            state.cartItems.push(newData)
        },

     Removecart:(state, action)=>{
  const itemindex = action.payload;
  state.cartItems = state.cartItems.filter((_, index) => index !== itemindex
  );
}

    },
})
export const {addTocart, Removecart}= cart.actions
export default cart.reducer
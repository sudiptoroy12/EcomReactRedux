 import { createSlice} from "@reduxjs/toolkit"

 const cartSlice = createSlice({
        name: 'cart',
        initialState:[],
        reducers:{
            addToCart: (store,action) =>{
                 store.push(action.payload)
            },
            removeFormCart: (store,action)=>{
               return store.filter(id => id!== action.payload)
               
            },
        }  
 })
export const cartAction = cartSlice.actions;
 export default cartSlice;
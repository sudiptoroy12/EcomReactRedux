import React from "react";
import CartItems from "../components/CartItems";
import CartDetails from "../components/CartDetails";
import { useSelector } from "react-redux";


const Cart = () => {
  const cartIds = useSelector((data)=> data.cart)
  const items = useSelector(data => data.items)

const itemsArray = items.filter(data =>{
    const cartItem = cartIds.indexOf(data.id)

    return cartItem >= 0
    
    
})

console.log("array",itemsArray);

 
  return (
    <div className="min-h-screen bag-page max-w-[80%] flex flex-col md:flex-row mx-auto gap-10 ">
      <div className="">
        {itemsArray.map((data)=>{return(
          <CartItems key={data.id} item={data} />)
        })}
        
      </div>
      <div className="flex min-w-72 flex-col justify-center md:m-auto ">
        <CartDetails />
      </div>
    </div>
  );
};

export default Cart;

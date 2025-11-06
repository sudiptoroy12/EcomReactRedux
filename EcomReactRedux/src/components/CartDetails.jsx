import React from 'react'
import { useSelector } from 'react-redux'

const CartDetails = () => {

    const cartIds = useSelector((data)=> data.cart)
  const items = useSelector(data => data.items)
  
const itemsArray = items.filter(data =>{
    const cartItem = cartIds.indexOf(data.id)

    return cartItem >= 0
    
    
})
    let totalItem = cartIds.length
      let  totalMRP = 0
      let  totalDiscount = 0
      const vat = 55

      itemsArray.forEach(items => {
        totalMRP += items.original_price;
        totalDiscount += items.original_price-items.current_price;
      });

      let finalPayment = totalMRP - totalDiscount + vat;
        
    

  return (
   <>
       <div className="mb-10 bg-black dark:bg-white p-4 text-white dark:text-black rounded-sm">
    <div className=" text-lg font-semibold ">PRICE DETAILS ({totalItem} Items) </div>
    <div className=" text-blue-500">
      <span className=" ">Total MRP</span>
      <span className="price-item-value float-right">₹{totalMRP}</span>
    </div>
    <div className="text-red-500 font-serif">
      <span className="">Discount on MRP</span>
      <span className=" float-right">-₹{totalDiscount}</span>
    </div>
    <div className=" font-light">
      <span className="">VAT</span>
      <span className="  float-right">{vat}</span>
    </div>
    <hr className='bg-black h-0.5'/>
    <div className=" pt-2">
      <span className="">Total Amount</span>
      <span className="float-right">₹{finalPayment}</span>
    </div>
  </div>
  <button className=" border border-black px-3 py-1 rounded-lg bg-black text-white dark:bg-green-600 dark:text-black font-bold w-full cursor-pointer">
    PLACE ORDER
  </button>
   </>
  )
}

export default CartDetails

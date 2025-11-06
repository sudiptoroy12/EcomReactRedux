import React from "react";
import { useDispatch } from "react-redux";
import { cartAction } from "../store/cartSlice";

const CartItems = ({ item }) => {
  const dispatch = useDispatch();

  const handleRemove = () => {
    dispatch(cartAction.removeFormCart(item.id));
  };
  return (
    <div className="pt-7 ">
      <div className="flex   border dark:border-white border-black  p-4 rounded-md justify-center md:justify-between  items-center relative ">
        <div className="flex flex-col md:flex-row gap-4 md:gap-16 items-center ">
          <div className=" max-w-28 ">
            <img
              className="w-full h-full rounded-lg border border-black"
              src={item.image}
            />
          </div>{" "}
          <div className="flex flex-col items-center md:items-start ">
            <div className="font-semibold text-xl">{item.company}</div>
            <div className="text-green-700 ">{item.item_name}</div>
            <div className="flex gap-2 pt-2">
              <span className=" font-bold  ">Rs {item.current_price}</span>
              <div>
                <span className="  text-xs text-gray-900  dark:text-gray-200 line-through">
                  Rs {item.original_price}
                </span>
                <span className=" font-serif">
                  ({item.discount_percentage}% OFF)
                </span>
              </div>
            </div>
            <div className=" pt-2">
              <span className=" font-bold mr-2">{item.return_period} days</span>{" "}
              return available
            </div>
            <div className=" font-light text-sm ">
              Delivery by
              <span className=" text-blue-600 ml-2">{item.delivery_date}</span>
            </div>
          </div>
        </div>

        <div
          className="absolute top-1 right-3 cursor-pointer"
          onClick={handleRemove}
        >
          X
        </div>
      </div>
    </div>
  );
};

export default CartItems;

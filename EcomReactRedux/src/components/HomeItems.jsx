import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { cartAction } from "../store/cartSlice";

const HomeItems = ({ item }) => {
  const cartIds = useSelector((data) => data.cart);

  const cartItem = cartIds.indexOf(item.id) >= 0;

  const dispatch = useDispatch();
  const handleCart = () => {
    dispatch(cartAction.addToCart(item.id));
  };
  const handleRemove = () => {
    dispatch(cartAction.removeFormCart(item.id));
  };

  return (
    <div className=" border border-black dark:border-white rounded-md   ">
      <div className="rounded-lg  ">
        {" "}
        <img className=" w-full h-full " src={item.image} alt="item image" />
      </div>
      <div className=" p-2 bg-black dark:bg-white  text-white dark:text-black ">
        <div className="font-light">
          {item.rating.stars} ⭐ | {item.rating.count}
        </div>
        <div className="font-semibold text-lg truncate">{item.company}</div>
        <div className="font-light truncate ">{item.item_name}</div>
        <div className="flex gap-2 pt-2">
          <span className=" font-bold  ">Rs {item.current_price}</span>
          <div>
            <span className="  text-xs text-gray-200  dark:text-gray-900 line-through">
              Rs{item.original_price}
            </span>
            <span className=" font-serif">
              ({item.discount_percentage}% OFF)
            </span>
          </div>
        </div>
        {cartItem ? (
          <button
            className=" border border-black px-3 py-1 rounded-lg bg-red-600 text-black font-bold w-full cursor-pointer mt-3"
            onClick={handleRemove}
          >
            Remove Form Cart
          </button>
        ) : (
          <button
            className=" border border-black px-3 py-1 rounded-lg bg-green-600 text-black font-bold w-full cursor-pointer mt-3"
            onClick={handleCart}
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
};

export default HomeItems;

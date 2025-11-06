import Darkmode from "./Darkmode";
import { IoMdPerson } from "react-icons/io";
import { FaHeart } from "react-icons/fa";
import { IoBag } from "react-icons/io5";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Navbar = () => {
   const cart = useSelector((data) => data.cart)
   console.log("cart", cart)

  return (
    <>
      <header className="flex flex-col md:flex-row md:justify-between h-32 md:h-20 bg-[rgba(0,0,0,0.4)]  items-center">
        <div className="flex items-center gap-10 md:ml-4">
          <Link to="/">
            <img
              className="h-12"
              src="../images/myntra_logo.webp"
              alt="Myntra Home"
            />
          </Link>
          <nav className="flex gap-4 font-semibold text-lg cursor-pointer">
            <a href="#">Men</a>
            <a href="#">Women</a>
            <a href="#">Kids</a>
          </nav>
        </div>

        <div className="flex gap-4 md:mr-4 mt-8 md:mt-0">
          <div className=" flex flex-col items-center">
            <span>
              <IoMdPerson />
            </span>

            <span className="action_name">Profile</span>
          </div>

          <div className=" flex flex-col items-center">
            <span>
              <FaHeart />
            </span>
            <span className="action_name">Wishlist</span>
          </div>


          <Link to='/cart' className="flex flex-col items-center relative">
          
            <span>
              <IoBag />
            </span>
            <span className="action_name">Cart</span>
            <span className="absolute -top-3 -right-1 bg-red-600 rounded-full px-1 text-xs">{cart.length}</span>
          </Link>
          <Darkmode />
        </div>
      </header>
    </>
  );
};

export default Navbar;

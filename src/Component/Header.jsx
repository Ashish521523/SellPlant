import React from "react";
import { FaSearch } from "react-icons/fa";
import { IoBagHandleOutline } from "react-icons/io5";
import { IoReorderThreeSharp } from "react-icons/io5";

function Header() {
  return (
    <>
      <nav className="flex justify-between py-4">
        <div className="flex mx-1">
          <img src="nav_image.png" className="h-10" />
          <p className="font-bold my-2 text-white">FloraVision.</p>
        </div>

        <ul className="flex text-white">
          <li className="mx-6 font-mono eras">Home</li>
          <li className="mx-6 font-mono eras">Plant type</li>
          <li className="mx-6 font-mono eras">More</li>
          <li className="mx-6 font-mono eras">Contact</li>
        </ul>

        <div className="flex text-white">
          <div className="mx-3">
            <FaSearch />
          </div>
          <div className="mx-3">
            <IoBagHandleOutline />
          </div>
          <div className="mx-3">
            <IoReorderThreeSharp />
          </div>
        </div>
      </nav>
    </>
  );
}

export default Header;

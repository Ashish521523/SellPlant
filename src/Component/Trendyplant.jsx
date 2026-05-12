import React from "react";
import { IoBagHandleOutline } from "react-icons/io5";

function Trendyplant() {
  return (
    <>
      <h1 className="text-center text-6xl text-white">Our Trendy plants</h1>
      <div className="text-white">
        <div className="flex  justify-center ">
          <div className="flex justify-around border-2 text-white w-7xl h-70 rounded-4xl my-8  bg-white/5">
            <div>
              <img src="image3.png" className="h-110 w-120 -mt-[123px]" />
            </div>

            <div className="mx-20 my-10">
              <h1 className="text-3xl">For Your Desks Decorations</h1>
              <p className="my-4">
                I recently added a beautiful desk decoration plant to my
                workspace, and it has made such a positve difference!
              </p>
              <h2 className="text-3xl">Rs. 599/-</h2>
              <div className="flex my-1">
                <button className="border-2 text-white w-30 h-8 rounded-sm">
                  Explore
                </button>
                <IoBagHandleOutline className="border-2 text-white w-10 h-8 rounded-sm mx-4" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex  justify-center my-10 ">
          <div className="flex justify-around border-2 text-white w-7xl h-70 rounded-4xl my-8  bg-white/5">
            <div className="mx-20 my-10">
              <h1 className="text-3xl">For Your Desks Decorations</h1>
              <p className="my-4">
                The greenery adds a touch of nature and serenity to my desk making it feel more inviting and calming
              </p>
              <h2 className="text-3xl">Rs. 399/-</h2>
              <div className="flex my-1">
                <button className="border-2 text-white w-30 h-8 rounded-sm">
                  Explore
                </button>
                <IoBagHandleOutline className="border-2 text-white w-10 h-8 rounded-sm mx-4" />
              </div>
            </div>

            <div>
              <img src="image4.png" className="h-110 w-120 -mt-[123px]" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Trendyplant;

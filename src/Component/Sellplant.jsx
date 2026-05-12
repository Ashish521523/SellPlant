import React from "react";
import { IoBagHandleOutline } from "react-icons/io5";

function Sellplant() {
  let items = [
    {
      image: "image1.png",
      plantName: "Aglaonema plant",
      about:
        " The Aglaonema plant, commonly known as chinese Evergreen known for its atlractive foliage and ease of care",
      Rs: "Rs. 300/-",
      button: (
        <IoBagHandleOutline className="border-2 border-white w-10 h-8 rounded-sm mx-4 text-white" />
      ),
    },

    {
      image: "imagei2.png",
      plantName: "Plantain Lilies",
      about:
        "Hostas are primaliy grown for their lush, decorative leaves, which come in a wide variety of shapes size",
      Rs: "Rs. 380/-",
      button: (
        <IoBagHandleOutline className="border-2 border-white w-10 h-8 rounded-sm mx-4 text-white" />
      ),
    },

    {
      image: "imagei3.png",
      plantName: "Cactus",
      about: " it is known for their ability to thrive in arid environment",
      Rs: "Rs. 259/-",
      button: (
        <IoBagHandleOutline className="border-2 border-white w-10 h-8 rounded-sm mx-4 text-white" />
      ),
    },

    {
      image: "imagei4.png",
      plantName: "Swiss cheese Plant",
      about:
        " It is a popular tropical houseplant known for its distinctive, perforated leaves",
      Rs: "Rs. 400/-",
      button: (
        <IoBagHandleOutline className="border-2 border-white w-10 h-8 rounded-sm mx-4 text-white" />
      ),
    },

    {
      image: "inagei5.png",
      plantName: "Sansevieria plant",
      about:
        " It is a popular indoor plant admired for its striking appearance and low-maintenance nature.",
      Rs: "Rs. 450/-",
      button: (
        <IoBagHandleOutline className="border-2 border-white w-10 h-8 rounded-sm mx-4 text-white" />
      ),
    },

    {
      image: "imagei6.png",
      plantName: "Agave plan",
      about:
        "The Agave plant is a genus of succulent plants known for their striking rosette of thick, fleshy leaves and architectural forms.",
      Rs: "Rs. 350/-",
      button: (
        <IoBagHandleOutline className="border-2 border-white w-10 h-8 rounded-sm mx-4 text-white" />
      ),
    },
  ];

  return (
    <>
      <h1 className="flex justify-center text-4xl my-30 text-white">
        Our Top Selling Plants
      </h1>
      <div className="flex flex-wrap justify-evenly ">
        {items.map((item, index) => (
          <div key={index} className="border-2 border-white h-100 w-80   mx-10  my-20 rounded-4xl  bg-white/5">
            <img src={item.image} className="w-90 h-80 -mt-[94px] -ml-[10px]" />

            <div className=" flex items-center justify-center">
              <div className="w-60">
                <h1 className="text-2xl text-white">{item.plantName}</h1>
                <p className="text-white">{item.about}</p>

                <div className="flex justify-between">
                  <h2 className="text-2xl text-white">{item.Rs}</h2>
                  {item.button}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default Sellplant;

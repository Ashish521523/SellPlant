import React, { useState } from "react";
import { SiYoutubemusic } from "react-icons/si";

function Part1() {
  let [rating, setRating] = useState();
  let stars = new Array(5).fill(0);
  return (
    <div className="flex justify-between text-white">
      <div className="w-145 ml-2 my-15">
        <h1 className="text-8xl">Earth's Exhale</h1>
        <p className="font-normal my-1 mx-2 tracking-wide">
          "Earth Exhale" symbolizes the purity and vitality ofth Earth's natural
          environment and its essential role in sustaining life.
        </p>
        <div className="flex ">
          <button className="border-2 text-white px-5 rounded-lg">
            Buy Now
          </button>
          <SiYoutubemusic className=" w-10 h-10 mx-3" />
          <p className="my-2 font-mono eras">Live Demo...</p>
        </div>

        <div className=" my-20 border-2 text-white w-90 h-40 rounded-2xl  bg-white/5">
          <div className="flex">
            <img
              src="image2.png"
              className="w-12 h-12 rounded-4xl  mx-4 my-3"
            />

            <p className="my-5">Ronnie Hamill</p>
            <div className="mt-11 -ml-[102px] cursor-pointer">
              {stars.map((__, index) => {
                return (
                  <span key={index}
                    className={
                      index < rating ? "text-[#FFF84E]" : "text-gray-400"
                    }
                    onClick={() => setRating(index+1)}
                  >
                    &#9734;
                  </span>
                );
              })}
            </div>
          </div>

          <p className="w-2xs mx-4 ">
            I can't express how thrilled I am with my new natural plants! They
            bring such a fresh and energy to my home.
          </p>
        </div>
      </div>

      <div className="border-2 text-white w-100 h-120 mx-25 my-15 rounded-4xl bg-white/5">
        <img src="image1.png" className="w-80 h-80 mx-8" />
        <div className="mx-15">
          <p>Indoor Plant</p>
          <h1 className="text-3xl">Aglaonema plant</h1>
          <button className="border-2 text-white px-5 rounded-lg py-2 my-2 ">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default Part1;

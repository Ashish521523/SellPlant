import React from "react";

function OurBest() {
  return (
    <>
      <h1 className="text-5xl flex justify-center my-20 text-white">Our Best o2</h1>

      <div className="flex justify-center ">
        <div className="flex justify-evenly border-2 border-white w-5/6 rounded-xl  bg-white/5">
          <img src="image1.png" className="w-150 h-auto" />
          <div className="w-100 mt-50">
            <h2 className="text-2xl text-white">
              We Have Small And Best O2 Plants Collection’s
            </h2>

            <p className="my-6 text-white">
              Oxygen-producing plants, often referred to as "O2 plants," are
              those that release oxygen into the atmosphere through the process
              of photosynthesis
            </p>

            <p className="text-white">
              Many plants can help filter out pollutants and toxins from the
              air, such as formaldehyde, benzene, and trichloroethylene. This
              makes the air cleaner and healthier to breathe.
            </p>

            <button className="border-2 border-red w-30 rounded-sm my-2 border-white text-white">
              Explore
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default OurBest;


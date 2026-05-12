import React from "react";

function Footer() {
  return (
    <>
      <footer className="flex justify-around text-white mt-30">
        <div className="my-10">
          <div className="flex mx-1">
            <img src="nav_image.png" className="h-10" />
            <p className="font-bold my-2">FloraVision.</p>
          </div>

          <p className="w-100 my-5 mx-2">
            "From lush indoor greens to vibrant <br /> outdoor blooms, our
            plants are crafted to <br /> thrive and elevate your living
            environment."
          </p>

          <div className="ml-2 my-5">
            <ul className="flex">
              <li>FB</li>
              <li className="mx-8">TW</li>
              <li>LI</li>
            </ul>
          </div>
        </div>

        <div>
          <h1>Quick Link's</h1>
          <ul className="my-5 underline">
            <li className="my-2">Home </li>
            <li className="my-2 ">Type's of plant's</li>
            <li className="my-2 ">Contact</li>
            <li className="my-2 ">Privacy</li>
          </ul>
        </div>

        <div>
          <h1>For Every Update.</h1>
          <div className="border-2 h-9 my-5">
            <input type="text" placeholder="EnterEmail" className="mx-2" />
            <button className="my-0.5 bg-white text-black w-30 h-7.5 rounded-sm">SUBSCRIBE</button>
          </div>
          <p className="my-28">FloraVision © all right reserve</p>
        </div>
      </footer>
    </>
  );
}

export default Footer;

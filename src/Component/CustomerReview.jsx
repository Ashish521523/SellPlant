import React, { useState } from "react";

function CustomerReview() {
  const [ratings, setRatings] = useState([0, 0, 0]);

  const stars = new Array(5).fill(0);

  const item = [
    {
      image: "imagec1.png",
      Name: "Shelly Russel",
      About:
        "Just got my hands on some absolutely awesome plants, and I couldn’t be happier!",
    },

    {
      image: "imagec2.jpg",
      Name: "Lula Rolfson",
      About:
        "Each one has its own unique charm and personality, and they’ve already started brightening up my space.",
    },

    {
      image: "imagec3.png",
      Name: "Carol Huels",
      About:
        "It's like bringing a little piece of nature indoors.",
    },
  ];

  const handleRating = (cardIndex, starIndex) => {
    const updatedRatings = [...ratings];
    updatedRatings[cardIndex] = starIndex + 1;
    setRatings(updatedRatings);
  };

  return (
    <>
      <h1 className="text-5xl flex justify-center my-12 text-white">
        Customer Review
      </h1>

      <div className="flex justify-evenly">
        {item.map((items, cardIndex) => (
          <div
            key={cardIndex}
            className="border-2 border-white h-70 w-80 mx-12 rounded-xl bg-white/5"
          >
            <div className="flex mt-12 mx-8">
              <img
                src={items.image}
                alt=""
                className="w-16 h-16 rounded-full"
              />

              <div>
                <h1 className="mx-4 my-2 text-white">{items.Name}</h1>

                <div className="mx-4 cursor-pointer">
                  {stars.map((_, starIndex) => (
                    <span
                      key={starIndex}
                      className={
                        starIndex < ratings[cardIndex]
                          ? "text-[#FFF84E] text-2xl"
                          : "text-gray-400 text-2xl"
                      }
                      onClick={() =>
                        handleRating(cardIndex, starIndex)
                      }
                    >
                      ★
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <p className="w-70 mx-7 my-5 text-white">
              {items.About}
            </p>
          </div>
        ))}
      </div>
    </>
  );
}

export default CustomerReview;
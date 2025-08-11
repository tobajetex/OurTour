import React, { useState } from "react";

const Tour = ({ ...props }) => {
  const [readMore, setReadMore] = useState(false);
  console.log("Tour component rendered with props:", props);
  const { id, name, info, image, price, setTours } = props;
  return (
    <div className="single-tour">
      <img src={image} alt={name} className="img" />
      <p className="tour-price">Price: ${price}</p>

      <div className="tour-info">
        <h5>{name}</h5>
        <p>
          {readMore ? info : `${info.substring(0, 300)}...`}{" "}
          <button onClick={() => setReadMore(!readMore)} className="info-btn">
            {readMore ? "Show Less" : "Read More"}
          </button>
        </p>

        <button
          onClick={() =>
            setTours((prevTours) => prevTours.filter((tour) => tour.id !== id))
          }
          className="delete-btn"
        >
          Not Interested
        </button>
      </div>
    </div>
  );
};

export default Tour;

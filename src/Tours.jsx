import React from "react";
import Tour from "./Tour";
const Tours = ({ ...props }) => {
  // Destructure props to access tours and setTours
  const { tours, setTours } = props;

  return (
    <div className="tours">
      {tours.map((tour) => {
        return <Tour key={tour.id} {...tour} setTours={setTours} />;
      })}
    </div>
  );
};

export default Tours;

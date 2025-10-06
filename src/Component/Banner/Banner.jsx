import React from "react";
import BookImg from "../../assets/books.jpg";

const Banner = () => {
  return (
    <div className="flex justify-between">
      <div>
        <h1>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsum
          quibusdam, ad est possimus dolores corrupti obcaecati officia aliquid
          nisi ex maiores deleniti. Quae est tempora molestias distinctio, a
          facilis pariatur.
        </h1>
        <button className="btn btn-primary"></button>
      </div>
      <div>
        <img src={BookImg} alt="" />
      </div>
    </div>
  );
};

export default Banner;

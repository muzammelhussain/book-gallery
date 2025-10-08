import React from "react";
import { FaStarHalfAlt } from "react-icons/fa";
import { Link } from "react-router";

const Book = ({ singleBook }) => {
  const {
    bookName,
    bookId,
    author,
    image,
    review,
    rating,
    category,
    tags,
    yearOfPublishing,
  } = singleBook;

  return (
    <Link to={`/bookDetails/${bookId}`}>
      <div>
        <div className="card bg-base-100 w-96 shadow-sm">
          <figure>
            <img src={image} alt="Shoes" />
          </figure>
          <div className="card-body">
            <div className="flex justify-between">
              {tags.map((tag) => (
                <button>{tag}</button>
              ))}
            </div>
            <h2 className="card-title">
              {bookName}
              <div className="badge badge-secondary">{yearOfPublishing}</div>
            </h2>
            <h2>{author}</h2>
            {/* <p>{review}</p> */}
            <div className="card-actions justify-end">
              <div className="badge badge-outline">{category}</div>
              <div className="badge badge-outline">
                {rating} <FaStarHalfAlt />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Book;

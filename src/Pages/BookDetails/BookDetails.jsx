import React from "react";
import { Link, useLoaderData, useParams } from "react-router";
import { addToStoreDB } from "../../Utilities/addToDB";

const BookDetails = () => {
  const { id } = useParams();
  const bookId = parseInt(id);
  const data = useLoaderData();
  const singleData = data.find((book) => book.bookId === bookId);
  const { bookName, image, review } = singleData;

  const handleMarkAsRead = (id) => {
    addToStoreDB(id);
    //console.log(addToStoreDB(id));
  };

  const helloFun = () => {
    console.log("i am from whish buuttion");
  };
  return (
    <div>
      <div className="card bg-base-100 w-96 shadow-sm">
        <figure className="px-10 pt-10">
          <img src={image} alt="Shoes" className="rounded-xl" />
        </figure>
        <div className="card-body items-center text-center">
          <h2 className="card-title">{bookName}</h2>
          <p>{review}</p>
          <div className="card-actions">
            <button
              onClick={() => handleMarkAsRead(id)}
              className="btn btn-primary"
            >
              Mark as Read
            </button>
            <button onClick={helloFun} className="btn btn-primary">
              Add To WishList
            </button>
            {/* <Link to="/home">
              <button className="btn btn-primary">Go Back</button>
            </Link> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;

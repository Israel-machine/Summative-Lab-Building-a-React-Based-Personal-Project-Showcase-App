import React, { useState } from "react";

function ItemCards({ name, price, origin, description }) {
//   const [isInStock, setIsInStock] = useState(true)
  return (
    <li className="card" data-testid="plant-item">
      <h3>{name}</h3>
      <p>Price: ${price}.00</p>
      <p>Origin: {origin}</p>
      <p>Description: {description}</p>
      {/* {isInStock ? (
        <button className="primary" onClick={() => setIsInStock(false)}>In Stock</button>
      ) : (
        <button onClick={() => setIsInStock(true)}>Out of Stock</button>
      )} */}
    </li>
  );
}
export default ItemCards
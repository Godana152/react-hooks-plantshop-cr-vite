import React from "react";

function PlantCard({plants,plantName,plantImage,plantPrice,plantId}) {
  return (
    <li className="card" data-testid="plant-item">
      <img src={plants.imageURL} alt={"plant name"} />
      <h4>{plants.name}</h4>
      <p>Price: {plants.price}</p>
      {true ? (
        <button className="primary">In Stock</button>
      ) : (
        <button>Out of Stock</button>
      )}
    </li>
  );
}

export default PlantCard;

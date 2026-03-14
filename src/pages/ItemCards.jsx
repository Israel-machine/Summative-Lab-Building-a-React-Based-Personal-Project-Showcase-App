import React, { useState } from "react";

function ItemCards({ coffeeId, name, price, origin, description, deleteCoffeeOption, editCoffeeOption }) {
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    name: name,
    price: price,
    origin: origin,
    description: description
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const onEditSave = () => {
    editCoffeeOption(formData, coffeeId);
    setIsEditing(false);
  };

  return (
    <li className="card" data-testid="plant-item">
      {isEditing ? (
        <div className="edit-form">
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Name"
          />
          <input
            name="price"
            type="number"
            value={formData.price}
            onChange={handleChange}
            placeholder="Price"
          />
          <input
            name="origin"
            value={formData.origin}
            onChange={handleChange}
            placeholder="Origin"
          />
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Description"
          />

          <button onClick={onEditSave}>Save</button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </div>
      ) : (
        <>
          <h3>{name}</h3>
          <p>Price: ${price}.00</p>
          <p>Origin: {origin}</p>
          <p>Description: {description}</p>
          <button onClick={() => deleteCoffeeOption(coffeeId)}>Delete</button>
          <button onClick={() => setIsEditing(true)}>Edit</button>
        </>
      )}
    </li>
  );
}

export default ItemCards;
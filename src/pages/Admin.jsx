import NavBar from "../NavBar"
import React, { useState } from "react";

function Admin() {
  const [coffeeName, setcoffeeName] = useState("")
  const [coffeePrice, setcoffeePrice] = useState(0)
  const [coffeeOrigin, setcoffeeOrigin] = useState("")
  const [coffeeDetails, setcoffeeDetails] = useState("")

  function handleEntry(e) {
    e.preventDefault();
    fetch("http://localhost:8000/coffee",
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: coffeeName,
          price: coffeePrice,
          origin: coffeeOrigin,
          description: coffeeDetails,
        })
      })
      .then(response => {
        if (response.ok) {
          return response.json();
        }
      })
      .then(newProduct => {
        alert(`Your ${newProduct.name} was added succesfully!`);
        setcoffeeName("");
        setcoffeePrice(0);

      })
      .catch((e) => {
        console.log(e);
        alert('Failed to add item. Please check your server.');
      });
  }

  function newName(event) {
    setcoffeeName(event.target.value)
  };

  function newPrice(event) {
    setcoffeePrice(event.target.value)
  };

  function newOrigin(event) {
    setcoffeeOrigin(event.target.value)
  };

  function newDescription(event) {
    setcoffeeDetails(event.target.value)
  };

  return (
    <>
      <NavBar />
      <h1>Admin Portal</h1>
      <div>
        <label>New Product Entry</label>
        <form>
          <div>
            <label >Coffee Name</label>
            <input type="text" placeholder="Enter Details" name="name" onChange={(event) => newName(event)} ></input>
          </div>
          <div>
            <label >Price</label>
            <input type="text" placeholder="Enter Details" name="price" onChange={(event) => newPrice(event)} ></input>
          </div>
          <div>
            <label >Origin</label>
            <input type="text" placeholder="Enter Details" name="origin" onChange={(event) => newOrigin(event)}></input>
          </div>
          <div>
            <label >Description</label>
            <input type="text" placeholder="Enter Details" name="description" onChange={(event) => newDescription(event)}></input>
          </div>
          <button type="submit" onClick={(e) => handleEntry(e)} >Submit New Entry</button>
        </form>
      </div>
    </>
  )
};

export default Admin
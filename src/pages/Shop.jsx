import NavBar from "../NavBar"
import React, { useState, useEffect } from "react";
import Search from "./Search"
import ItemCards from "./ItemCards"

function Shop() {
    const [coffeeOptions, setcoffeeOptions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState(""); // sets default search term to ""

    function renderCoffeeInfo() {
        fetch("http://localhost:8000/coffee")
            .then(res => res.json())
            .then(data => { setcoffeeOptions(data); setLoading(false) })//always create a loading state to handle slow data updates.
            .catch(error => console.log('Error fetching data:', error));
    }

    useEffect(() => {
        renderCoffeeInfo();
        // based on this array (dependency array)
        // when empty, only runs on mount
        // runs functions inside when things change in dependency array
    }, []);

    const filteredCoffee = coffeeOptions.filter((coffeeOption) => {
        const hasCoffeeName = coffeeOption.name
        if (hasCoffeeName) {
            const lowerCaseCoffeeName = coffeeOption.name.toLowerCase()
            const lowerCaseSearch = search.toLowerCase()
            if (lowerCaseCoffeeName.includes(lowerCaseSearch)) {
                return coffeeOption
            }
        }

        // return plant.name && plant.name.toLowerCase().includes(search.toLowerCase());
    })


    if (loading) return <h1>Loading Coffee...</h1>;
    return (
        <>
            <NavBar />
            <Search search={search} setSearch={setSearch} />
            <div className="inventory-container">
                <h1>Inventory</h1>
                <ul className="cards">
                    {filteredCoffee.map((coffeeOption) => (
                        <ItemCards
                            key={coffeeOption.id}
                            name={coffeeOption.name}
                            price={coffeeOption.price}
                            origin={coffeeOption.origin}
                            description={coffeeOption.description}
                        />
                    ))}
                </ul>
            </div>

        </>

    )
};

export default Shop
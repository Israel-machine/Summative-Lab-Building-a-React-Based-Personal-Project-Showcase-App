import NavBar from "../NavBar"
import React, { useState, useEffect } from "react";
import Search from "./Search"
import ItemCards from "./ItemCards"
import useCoffeeOptions from "../hooks/useCoffeeOptions";

function Shop() {
    const { coffeeOptions, loading, deleteCoffeeOption, editCoffeeOption } = useCoffeeOptions()
    const [search, setSearch] = useState(""); 

    const filteredCoffee = coffeeOptions.filter((coffeeOption) => {
        const hasCoffeeName = coffeeOption.name
        if (hasCoffeeName) {
            const lowerCaseCoffeeName = coffeeOption.name.toLowerCase()
            const lowerCaseSearch = search.toLowerCase()
            if (lowerCaseCoffeeName.includes(lowerCaseSearch)) {
                return coffeeOption
            }
        }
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
                            deleteCoffeeOption={deleteCoffeeOption}
                            coffeeId={coffeeOption.id}
                            editCoffeeOption={editCoffeeOption}
                        />
                    ))}
                </ul>
            </div>

        </>

    )
};

export default Shop
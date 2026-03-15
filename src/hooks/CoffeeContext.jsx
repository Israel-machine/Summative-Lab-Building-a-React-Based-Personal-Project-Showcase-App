import { createContext, useState, useEffect } from "react";

export const CoffeeOptionsContext = createContext()

export const CoffeeOptionsProvider = ({ children }) => {
    const [coffeeOptions, setCoffeeOptions] = useState([])
    const [loading, setLoading] = useState(true)

    function renderCoffeeInfo() {
        fetch("http://localhost:3000/coffee")
            .then(res => res.json())
            .then(data => { setCoffeeOptions(data); setLoading(false) })
            .catch(error => console.log('Error fetching data:', error));
    }

    useEffect(() => {
        renderCoffeeInfo();
    }, []);

    function deleteCoffeeOption(coffeeId) {
        fetch(`http://localhost:3000/coffee/${coffeeId}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            },
        })
            .then(response => {
                if (response.ok) {
                    return response.json();
                }
            })
            .then(data => {
                alert(`Successfully deleted ${data.name} from list!`);
                renderCoffeeInfo()
            })
            .catch((e) => {
                console.log(e);
            });
    }

    function editCoffeeOption(coffeeInfo, coffeeId) {
        fetch(`http://localhost:3000/coffee/${coffeeId}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: coffeeInfo.name,
                price: coffeeInfo.price,
                origin: coffeeInfo.origin,
                description: coffeeInfo.description,
            })
        })
            .then(response => {
                if (response.ok) {
                    return response.json();
                }
            })
            .then(data => {
                alert(`Successfully edited ${data.name}!`);
                renderCoffeeInfo()
            })
            .catch((e) => {
                console.log(e);
            });
    }

    return (
        <CoffeeOptionsContext.Provider value={{ coffeeOptions, loading, deleteCoffeeOption, editCoffeeOption }}>
            {children}
        </CoffeeOptionsContext.Provider>
    )
}
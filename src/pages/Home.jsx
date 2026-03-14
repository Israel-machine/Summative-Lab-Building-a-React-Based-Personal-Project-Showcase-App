import React, { useState, useEffect } from "react";
import NavBar from "../NavBar"

function Home() {
    const [storeInfo, setStoreInfo] = useState(null);
    const [loading, setLoading] = useState(true);
    // const [search, setSearch] = useState(""); // sets default search term to ""
    function renderStoreInfo() {
        fetch("http://localhost:8000/store_info")
            .then(res => res.json())
            .then(data => { setStoreInfo(data); setLoading(false) })//always create a loading state to handle slow data updates.
            .catch(error => console.log('Error fetching data:', error));
    }

    useEffect(() => {
        renderStoreInfo();
        // based on this array (dependency array)
        // when empty, only runs on mount
        // runs functions inside when things change in dependency array
    }, []);

    return (
        <>
            <NavBar />
            {loading ?
                <div>Loading...</div> :
                <>
                    <h1 >{storeInfo[0].name}</h1>
                    <img src="https://i.ytimg.com/vi/G13L8rNyzSM/maxresdefault.jpg" atl="Imagine Sitting by the Hudson River" />
                    <h2 >{storeInfo[0].description}</h2>
                    <p >Phone Number:{storeInfo[0].phone_number}</p>
                </>
            }
        </>)

};

export default Home
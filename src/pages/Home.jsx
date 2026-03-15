import React, { useState, useEffect } from "react";
import NavBar from "../NavBar"
import useFetchStore from "../hooks/useFetchStoreInfo";

function Home() {
    const { loading, data } = useFetchStore('http://localhost:3000/store_info')


    return (
        <>
            <NavBar />
            {loading ?
                <div>Loading...</div> :
                <>
                    <h1 >{data[0].name}</h1>
                    <img src="https://i.ytimg.com/vi/G13L8rNyzSM/maxresdefault.jpg" atl="Imagine Sitting by the Hudson River" />
                    <h2 >{data[0].description}</h2>
                    <p >Phone Number:{data[0].phone_number}</p>
                </>
            }
        </>)

};

export default Home
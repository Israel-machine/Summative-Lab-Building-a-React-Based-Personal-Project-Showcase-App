import { useState, useEffect } from "react";

function useFetchStore(url) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    function renderStoreInfo() {
        fetch(url)
            .then(res => res.json())
            .then(data => { setData(data); setLoading(false) })
    }

    useEffect(() => {
        renderStoreInfo();
    }, []);


    return { loading, data };
}

export default useFetchStore;
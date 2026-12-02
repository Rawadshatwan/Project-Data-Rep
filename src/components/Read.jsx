// src/components/Read.jsx
// This component fetches bounty data from the backend and displays it using the Bounties component
import axios from "axios";
import { useState, useEffect } from "react";
import Bounties from "./Bounties";

function Read() {
    const [data, setData] = useState([]);

    const Reload = () => {
        console.log("Reloading bounty data...");
        axios.get('http://localhost:4000/api/bounties')
            .then((response) => {
                setData(response.data);
            })
            .catch((error) => {
                console.error("Error reloading data:", error);
            });
    };
    // This useEffect hook fetches bounty data when the component mounts
    useEffect(() => {
        Reload();
    }, []);
    return (
        <div>
            <h2>Fantasy Bounties</h2>
            <Bounties bounties={data} ReloadData={Reload} />
        </div>
    );
}

export default Read;
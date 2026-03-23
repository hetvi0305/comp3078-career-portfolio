import { useEffect, useState } from "react";
import { getCredentials } from "../services/api";

export default function Credentials() {
    const [items, setItems] = useState([]);

    useEffect(() => {
        getCredentials()
        .then((res) => setItems(res.data))
        .catch((err) => console.log(err));
    }, []);

    return (
        <div className="page">
        <h1 className="section-title">Academic Credentials</h1>

        <div className="card-grid">
            {items.map((item) => (
            <div key={item._id} className="card">
                <h3>{item.title}</h3>

                <p className="subtle">
                <span className="highlight">Institution:</span> {item.institution}
                </p>
                <p className="subtle">
                <span className="highlight">Year:</span> {item.year}
                </p>
                <p className="subtle">
                <span className="highlight">Type:</span> {item.type}
                </p>

                <div className="content-section">
                <div className="content-heading">Description</div>
                <p className="content-text">{item.description}</p>
                </div>
            </div>
            ))}
        </div>
        </div>
    );
}
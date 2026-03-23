import { useEffect, useState } from "react";
import { getPersonal } from "../services/api";

export default function Resume() {
    const [data, setData] = useState([]);

    useEffect(() => {
        getPersonal()
        .then((res) => setData(res.data))
        .catch((err) => console.log(err));
    }, []);

    return (
        <div className="page">
        <h1 className="section-title">Resume</h1>

        {data.map((item) => (
            <div key={item._id} className="resume-block">
                
                <p className="content-text" style={{ whiteSpace: "pre-line" }}>
                <a href={item.resume}
                    target="_blank"
                    rel="noreferrer"
                    className="button"> View Resume </a>
                </p>
            </div>
        ))}
        </div>
    );
}
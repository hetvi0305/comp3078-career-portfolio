import { useEffect, useState } from "react";
import { getPersonal } from "../services/api";

export default function About() {
    const [data, setData] = useState([]);

    useEffect(() => {
        getPersonal()
        .then((res) => setData(res.data))
        .catch((err) => console.log(err));
    }, []);

    return (
        <div className="page">
        <h1 className="section-title">About Me</h1>

        {data.map((item) => (
            <div key={item._id} className="split-section">
            <div className="card">
                <div className="content-section">
                <div className="content-heading">Bio</div>
                <p className="content-text">{item.bio}</p>
                </div>

                <div className="content-section">
                <div className="content-heading">Career Goal</div>
                <p className="content-text">{item.careerGoal}</p>
                </div>

                <div className="content-section">
                <div className="content-heading">Cover Letter</div>
                <p className="content-text" style={{ whiteSpace: "pre-line" }}>
                    {item.coverLetter}
                </p>
                </div>

                <div className="content-section contact-box">
                <div className="content-heading">Contact Links</div>

                <p>
                    <span className="highlight">Email:</span>{" "}
                    <a href={`mailto:${item.email}`} className="link">
                    {item.email}
                    </a>
                </p>

                <p>
                    <span className="highlight">LinkedIn:</span>{" "}
                    <a
                    href={item.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="link"
                    >
                    {item.linkedin}
                    </a>
                </p>

                <p>
                    <span className="highlight">GitHub:</span>{" "}
                    <a
                    href={item.github}
                    target="_blank"
                    rel="noreferrer"
                    className="link"
                    >
                    {item.github}
                    </a>
                </p>
                </div>
            </div>
            </div>
        ))}
        </div>
    );
}
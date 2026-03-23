import { useEffect, useState } from "react";
import { getCapstone } from "../services/api";

export default function Capstone() {
    const [data, setData] = useState([]);

    useEffect(() => {
        getCapstone()
        .then((res) => setData(res.data))
        .catch((err) => console.log(err));
    }, []);

    return (
        <div className="page">
        <h1 className="section-title">Capstone Project</h1>

        {data.map((item) => (
            <div key={item._id} className="card">
            <h2>{item.title}</h2>

            <div className="content-section">
                <div className="content-heading">Project Summary</div>
                <p className="content-text">{item.summary}</p>
            </div>

            <div className="content-section">
                <div className="content-heading">Project Vision</div>
                <p className="content-text">{item.vision}</p>
            </div>

            <div className="content-section">
                <div className="content-heading">Business Requirements</div>
                <p className="content-text">{item.businessRequirements}</p>
            </div>

            <div className="content-section">
                <div className="content-heading">Project Plan</div>
                <p className="content-text">{item.projectPlan}</p>
            </div>

            <div className="content-section">
                <div className="content-heading">
                Requirements Analysis and Design
                </div>
                <p className="content-text">{item.analysisDesign}</p>
            </div>

            <div className="content-section">
                <div className="content-heading">System Implementation</div>
                <p className="content-text">{item.implementation}</p>
            </div>

            {item.technologies?.length > 0 && (
                <div className="content-section">
                <div className="content-heading">Technologies</div>
                <div className="badges">
                    {item.technologies.map((tech, index) => (
                    <span key={index} className="badge">
                        {tech}
                    </span>
                    ))}
                </div>
                </div>
            )}

            {item.statusReports?.length > 0 && (
                <div className="content-section">
                <div className="content-heading">Status Reports</div>
                <ul className="list">
                    {item.statusReports.map((report, index) => (
                    <li key={index}>{report}</li>
                    ))}
                </ul>
                </div>
            )}

            {item.wireframes?.length > 0 && (
                <div className="content-section">
                <div className="content-heading">Wireframes / Mockups</div>
                <ul className="list">
                    {item.wireframes.map((frame, index) => (
                    <li key={index}>{frame}</li>
                    ))}
                </ul>
                </div>
            )}
            </div>
        ))}
        </div>
    );
}
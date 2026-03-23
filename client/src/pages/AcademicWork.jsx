import { useEffect, useState } from "react";
import { getAcademicWorks } from "../services/api";

export default function AcademicWork() {
    const [projects, setProjects] = useState([]);

    useEffect(() => {
        getAcademicWorks()
        .then((res) => setProjects(res.data))
        .catch((err) => console.log(err));
    }, []);

    const renderFormattedDescription = (text) => {
        if (!text) return null;

        return text.split("\n").map((line, index) => {
        const trimmed = line.trim();

        if (!trimmed) {
            return <br key={index} />;
        }

        if (trimmed.includes("Key Features")) {
            return (
            <div key={index} className="content-section">
                <div className="content-heading">Key Features</div>
            </div>
            );
        }

        if (trimmed.includes("Features")) {
            return (
            <div key={index} className="content-section">
                <div className="content-heading">Features</div>
            </div>
            );
        }

        if (trimmed.includes("What I Learned")) {
            return (
            <div key={index} className="content-section">
                <div className="content-heading">What I Learned</div>
            </div>
            );
        }

        if (trimmed.startsWith("•")) {
            return (
            <li key={index} className="content-list">
                {trimmed.replace("•", "").trim()}
            </li>
            );
        }

        return (
            <p key={index} className="content-text">
            {trimmed}
            </p>
        );
        });
    };

    return (
        <div className="page">
        <h1 className="section-title">Academic Work Samples</h1>
        <p className="section-subtitle">
            These projects highlight my experience in full-stack development,
            real-time applications, API integration, enterprise systems, and modern
            deployment workflows.
        </p>

        <div className="card-grid">
            {projects.map((project) => (
            <div key={project._id} className="card">
                <h2>{project.title}</h2>

                <p className="subtle">
                <span className="highlight">Course:</span> {project.course}
                </p>

                <div>{renderFormattedDescription(project.description)}</div>

                <div className="content-section">
                <div className="content-heading">Technologies Used</div>
                <div className="badges">
                    {project.technologies?.map((tech, index) => (
                    <span key={index} className="badge">
                        {tech}
                    </span>
                    ))}
                </div>
                </div>

                {project.githubLink && (
                <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noreferrer"
                    className="button"
                >
                    View Code
                </a>
                )}
            </div>
            ))}
        </div>
        </div>
    );
}
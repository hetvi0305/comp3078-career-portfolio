import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getPersonal, getAcademicWorks, getCapstone } from "../services/api";

export default function Home() {
    const [personal, setPersonal] = useState([]);
    const [projects, setProjects] = useState([]);
    const [capstone, setCapstone] = useState([]);

    useEffect(() => {
        getPersonal()
        .then((res) => setPersonal(res.data))
        .catch((err) => console.log(err));

        getAcademicWorks()
        .then((res) => setProjects(res.data))
        .catch((err) => console.log(err));

        getCapstone()
        .then((res) => setCapstone(res.data))
        .catch((err) => console.log(err));
    }, []);

    const featuredProjects = projects.slice(0, 3);

    return (
        <>
        {personal.map((item) => (
            <section className="hero" key={item._id}>
            <div className="hero-inner">
                <h1>{item.name}</h1>

                <p style={{ fontWeight: "500", opacity: 0.95, marginBottom: "12px" }}>
                Full-Stack Developer | React | Node.js | MongoDB
                </p>

                <p>
                {item.bio}
                </p>

                <div className="hero-buttons">
                <Link to="/academic-work" className="hero-btn">
                    View Projects
                </Link>
                <Link to="/capstone" className="hero-btn secondary">
                    View Capstone
                </Link>
                <Link to="/contact" className="hero-btn secondary">
                    Contact Me
                </Link>
                </div>
            </div>
            </section>
        ))}

        <div className="page">
            <h2 className="section-title">Portfolio Overview</h2>
            <p className="section-subtitle">
            This portfolio presents my academic projects, credentials, capstone
            work, and professional experience in a structured and professional
            format. It reflects my development as a Computer Programming student
            and my goal of building impactful software solutions.
            </p>

            <div className="card-grid">
            <div className="card">
                <div className="content-section">
                <div className="content-heading">Personal Profile</div>
                <p className="content-text">
                    Learn more about my background, technical interests, career
                    goals, and the motivation behind my work as an aspiring software
                    developer.
                </p>
                </div>
            </div>

            <div className="card">
                <div className="content-section">
                <div className="content-heading">Academic Work</div>
                <p className="content-text">
                    Explore the projects I have completed in areas such as web
                    development, real-time applications, enterprise systems, and
                    full-stack development.
                </p>
                </div>
            </div>

            <div className="card">
                <div className="content-section">
                <div className="content-heading">Capstone Project</div>
                <p className="content-text">
                    Review the vision, planning, business requirements, and
                    implementation details of my capstone project.
                </p>
                </div>
            </div>

            <div className="card">
                <div className="content-section">
                <div className="content-heading">Professional Summary</div>
                <p className="content-text">
                    View my work samples, volunteer experience, and achievements
                    that demonstrate communication, support, leadership, and
                    technical growth.
                </p>
                </div>
            </div>
            </div>

            {featuredProjects.length > 0 && (
            <>
                <h2 className="section-title" style={{ marginTop: "40px" }}>
                Featured Projects
                </h2>

                <div className="card-grid">
                {featuredProjects.map((project) => (
                    <div key={project._id} className="card">
                    <h3>{project.title}</h3>

                    <p className="subtle">
                        <span className="highlight">Course:</span> {project.course}
                    </p>

                    <p className="content-text">{project.description?.split("\n")[0]}</p>

                    <div className="badges">
                        {project.technologies?.slice(0, 5).map((tech, index) => (
                        <span key={index} className="badge">
                            {tech}
                        </span>
                        ))}
                    </div>

                    <Link to="/academic-work" className="button">
                        View Full Project Section
                    </Link>
                    </div>
                ))}
                </div>
            </>
            )}

            {capstone.length > 0 && (
            <>
                <h2 className="section-title" style={{ marginTop: "40px" }}>
                Capstone Highlight
                </h2>

                {capstone.slice(0, 1).map((item) => (
                <div key={item._id} className="card">
                    <div className="content-section">
                    <div className="content-heading">{item.title}</div>
                    <p className="content-text">{item.summary}</p>
                    </div>

                    <div className="content-section">
                    <div className="content-heading">Project Vision</div>
                    <p className="content-text">{item.vision}</p>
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

                    <Link to="/capstone" className="button">
                    View Full Capstone
                    </Link>
                </div>
                ))}
            </>
            )}
        </div>
        </>
    );
}
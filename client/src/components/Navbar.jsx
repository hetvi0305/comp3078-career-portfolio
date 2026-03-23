import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <nav className="navbar">
        <div className="navbar-inner">
            <Link to="/" className="logo">
            Hetvi Patel
            </Link>

            <div className="nav-links">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/about" className="nav-link">About</Link>
            <Link to="/resume" className="nav-link">Resume</Link>
            <Link to="/credentials" className="nav-link">Credentials</Link>
            <Link to="/academic-work" className="nav-link">Academic Work</Link>
            <Link to="/capstone" className="nav-link">Capstone</Link>
            <Link to="/professional" className="nav-link">Professional</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
            </div>
        </div>
        </nav>
    );
}
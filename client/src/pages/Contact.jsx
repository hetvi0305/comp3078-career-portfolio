import { useEffect, useState } from "react";
import { getPersonal } from "../services/api";

export default function Contact() {
  const [data, setData] = useState([]);

  useEffect(() => {
    getPersonal()
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="page">
      <h1 className="section-title">Contact</h1>

      {data.map((item) => (
        <div key={item._id} className="card contact-box">
          <div className="content-section">
            <div className="content-heading">Contact Information</div>

            <p>
              <span className="highlight">Name:</span> {item.name}
            </p>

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
      ))}
    </div>
  );
}
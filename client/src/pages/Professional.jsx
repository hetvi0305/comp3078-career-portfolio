import { useEffect, useState } from "react";
import { getProfessional } from "../services/api";

export default function Professional() {
  const [data, setData] = useState([]);

  useEffect(() => {
    getProfessional()
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="page">
      <h1 className="section-title">Professional Summary</h1>

      {data.map((item) => (
        <div key={item._id} className="split-section">
          <div className="card">
            <div className="content-section">
              <div className="content-heading">Professional Work Samples</div>
              <ul className="list">
                {item.workSamples?.map((work, index) => (
                  <li key={index}>{work}</li>
                ))}
              </ul>
            </div>

            <div className="content-section">
              <div className="content-heading">
                Community Service / Volunteer Work
              </div>
              <ul className="list">
                {item.volunteerWork?.map((volunteer, index) => (
                  <li key={index}>{volunteer}</li>
                ))}
              </ul>
            </div>

            <div className="content-section">
              <div className="content-heading">Awards and Recognition</div>
              <ul className="list">
                {item.awards?.map((award, index) => (
                  <li key={index}>{award}</li>
                ))}
              </ul>
            </div>

            <div className="content-section">
              <div className="content-heading">Letters of Recommendation</div>
              <ul className="list">
                {item.recommendations?.map((recommendation, index) => (
                  <li key={index}>{recommendation}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
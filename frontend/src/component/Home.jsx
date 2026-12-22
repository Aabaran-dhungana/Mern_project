import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import ReportCard from "./ReportCard";
import { API_URL, getError, getUser } from "../config";

const Home = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const user = getUser();

  const getData = async () => {
    try {
      const result = await axios({
        url: `${API_URL}/report`,
        method: "GET",
      });
      setReports(result.data.result);
    } catch (err) {
      setError(getError(err));
    }
    setLoading(false);
  };

  useEffect(() => {
    getData();
  }, []);

  const total = reports.length;
  const resolved = reports.filter((item) => item.status === "Resolved").length;
  const inProgress = reports.filter(
    (item) => item.status === "In Progress" || item.status === "Under Review",
  ).length;
  const pending = reports.filter((item) => item.status === "Pending").length;

  return (
    <div>
      <section className="hero">
        <div className="hero-inner">
          <h1>See a problem in your neighbourhood? Report it.</h1>
          <p>
            Potholes, uncollected garbage, dead streetlights, blocked drains.
            Tell us where it is and follow it until it is fixed.
          </p>
          <div className="hero-buttons">
            <Link
              to={user ? "/report-problem" : "/login"}
              className="btn btn-accent"
            >
              Report a Problem
            </Link>
            <Link to="/reports" className="btn btn-outline-light">
              Browse reports
            </Link>
          </div>
        </div>
      </section>

      <div className="page">
        <section className="stats">
          <div className="stat">
            <strong>{total}</strong>
            <span>Reports submitted</span>
          </div>
          <div className="stat">
            <strong>{pending}</strong>
            <span>Waiting for review</span>
          </div>
          <div className="stat">
            <strong>{inProgress}</strong>
            <span>Being handled</span>
          </div>
          <div className="stat">
            <strong>{resolved}</strong>
            <span>Resolved</span>
          </div>
        </section>

        <section>
          <div className="row-between section-head">
            <h2>Recent reports</h2>
            <Link className="link" to="/reports">
              See all reports
            </Link>
          </div>
          {loading && <p className="muted">Loading reports...</p>}
          {error && <div className="alert alert-error">{error}</div>}
          {!loading && !error && reports.length === 0 && (
            <p className="muted">
              No reports yet. Be the first to report a problem.
            </p>
          )}
          <div className="grid">
            {reports.slice(0, 3).map((report) => {
              return <ReportCard key={report._id} report={report} />;
            })}
          </div>
        </section>

        <section>
          <h2>How it works</h2>
          <div className="steps">
            <div className="card step">
              <h3>1. Report</h3>
              <p className="muted">
                Create an account, describe the problem, add a photo and the
                ward number.
              </p>
            </div>
            <div className="card step">
              <h3>2. Review</h3>
              <p className="muted">
                Administrators check the report, set its priority and update
                its status.
              </p>
            </div>
            <div className="card step">
              <h3>3. Resolve</h3>
              <p className="muted">
                Follow every update on the report page until the problem is
                resolved.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;

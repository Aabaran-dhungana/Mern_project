import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import StatusBadge from "./StatusBadge";
import { API_URL, authHeader, formatDate, getError, getUser } from "../config";

const Dashboard = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const user = getUser();

  const getData = async () => {
    try {
      const result = await axios({
        url: `${API_URL}/report/myreports`,
        method: "GET",
        headers: authHeader(),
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

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this report?")) return;
    try {
      await axios({
        url: `${API_URL}/report/${id}`,
        method: "DELETE",
        headers: authHeader(),
      });
      getData();
    } catch (err) {
      setError(getError(err));
    }
  };

  const pending = reports.filter((item) => item.status === "Pending").length;
  const inProgress = reports.filter(
    (item) => item.status === "Under Review" || item.status === "In Progress",
  ).length;
  const resolved = reports.filter((item) => item.status === "Resolved").length;

  return (
    <div className="page">
      <div className="row-between section-head">
        <div>
          <h1>Hello, {user.fullName.split(" ")[0]}</h1>
          <p className="muted">Here is where your reports stand.</p>
        </div>
        <Link className="btn btn-primary" to="/report-problem">
          New report
        </Link>
      </div>

      <section className="stats">
        <div className="stat">
          <strong>{reports.length}</strong>
          <span>Total reports</span>
        </div>
        <div className="stat">
          <strong>{pending}</strong>
          <span>Pending</span>
        </div>
        <div className="stat">
          <strong>{inProgress}</strong>
          <span>In progress</span>
        </div>
        <div className="stat">
          <strong>{resolved}</strong>
          <span>Resolved</span>
        </div>
      </section>

      {loading && <p className="muted">Loading your reports...</p>}
      {error && <div className="alert alert-error">{error}</div>}
      {!loading && reports.length === 0 && (
        <div className="card empty">
          You have not reported anything yet.{" "}
          <Link className="link" to="/report-problem">Report your first problem</Link>
        </div>
      )}

      {reports.length > 0 && (
        <div className="card table-wrap">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((report) => {
                return (
                  <tr key={report._id}>
                    <td>{report.title}</td>
                    <td>{report.category}</td>
                    <td><StatusBadge status={report.status} /></td>
                    <td>{formatDate(report.createdAt)}</td>
                    <td className="table-actions">
                      <button className="btn btn-small" onClick={() => navigate(`/reports/${report._id}`)}>
                        View
                      </button>
                      {report.status === "Pending" && (
                        <button className="btn btn-small" onClick={() => navigate(`/update/${report._id}`)}>
                          Edit
                        </button>
                      )}
                      {(report.status === "Pending" || report.status === "Rejected") && (
                        <button className="btn btn-small btn-danger" onClick={() => handleDelete(report._id)}>
                          Delete
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Dashboard;

import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import StatusBadge from "./StatusBadge";
import {
  API_URL,
  authHeader,
  categories,
  formatDate,
  getError,
  statuses,
} from "../config";

// shows a list of names with a bar for each count
const BarList = ({ title, items }) => {
  const max = Math.max(1, ...items.map((item) => item.count));
  return (
    <div className="card">
      <h3>{title}</h3>
      {items.length === 0 && <p className="muted small">No data yet.</p>}
      {items.map((item) => {
        return (
          <div className="bar-row" key={item._id}>
            <span className="bar-label">{item._id}</span>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${(item.count / max) * 100}%` }}></div>
            </div>
            <span className="bar-count">{item.count}</span>
          </div>
        );
      })}
    </div>
  );
};

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [reports, setReports] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const getStats = async () => {
    try {
      const result = await axios({
        url: `${API_URL}/admin/dashboard`,
        method: "GET",
        headers: authHeader(),
      });
      setStats(result.data.result);
    } catch (err) {
      setError(getError(err));
    }
  };

  const getReports = async () => {
    try {
      const result = await axios({
        url: `${API_URL}/admin/reports`,
        method: "GET",
        headers: authHeader(),
        params: { search: search, category: category, status: status },
      });
      setReports(result.data.result);
    } catch (err) {
      setError(getError(err));
    }
    setLoading(false);
  };

  useEffect(() => {
    getStats();
  }, []);

  useEffect(() => {
    getReports();
  }, [search, category, status]);

  const countOf = (name) => {
    if (!stats) return 0;
    const found = stats.byStatus.find((item) => item._id === name);
    return found ? found.count : 0;
  };

  // show statuses in the same order every time
  const statusItems = stats
    ? statuses
        .map((name) => ({ _id: name, count: countOf(name) }))
        .filter((item) => item.count > 0)
    : [];

  return (
    <div className="page">
      <h1>Admin dashboard</h1>
      <p className="muted">Monitor every report and open one to update it.</p>

      {error && <div className="alert alert-error">{error}</div>}

      {stats && (
        <>
          <section className="stats">
            <div className="stat">
              <strong>{stats.totalReports}</strong>
              <span>Total reports</span>
            </div>
            <div className="stat">
              <strong>{stats.totalUsers}</strong>
              <span>Registered residents</span>
            </div>
            <div className="stat">
              <strong>{countOf("Pending")}</strong>
              <span>Waiting for review</span>
            </div>
            <div className="stat">
              <strong>{countOf("Resolved")}</strong>
              <span>Resolved</span>
            </div>
          </section>

          <section className="grid">
            <BarList title="Reports by status" items={statusItems} />
            <BarList title="Reports by category" items={stats.byCategory} />
            <BarList title="Reports by priority" items={stats.byPriority} />
          </section>
        </>
      )}

      <h2>All reports</h2>
      <div className="filters">
        <input
          type="text"
          placeholder="Search reports"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All categories</option>
          {categories.map((item) => {
            return <option key={item} value={item}>{item}</option>;
          })}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          {statuses.map((item) => {
            return <option key={item} value={item}>{item}</option>;
          })}
        </select>
      </div>

      {loading && <p className="muted">Loading reports...</p>}
      {!loading && reports.length === 0 && (
        <div className="card empty">No reports match your search.</div>
      )}

      {reports.length > 0 && (
        <div className="card table-wrap">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Reported by</th>
                <th>Ward</th>
                <th>Priority</th>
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
                    <td>{report.reportedBy ? report.reportedBy.fullName : "Deleted user"}</td>
                    <td>{report.wardNumber}</td>
                    <td>{report.priority}</td>
                    <td><StatusBadge status={report.status} /></td>
                    <td>{formatDate(report.createdAt)}</td>
                    <td className="table-actions">
                      <button className="btn btn-small btn-primary" onClick={() => navigate(`/reports/${report._id}`)}>
                        Manage
                      </button>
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

export default AdminDashboard;

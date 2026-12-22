import { useEffect, useState } from "react";
import axios from "axios";
import ReportCard from "./ReportCard";
import { API_URL, categories, getError, statuses } from "../config";

const ReadAllReports = () => {
  const [reports, setReports] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getData = async () => {
    setLoading(true);
    setError("");
    try {
      const result = await axios({
        url: `${API_URL}/report`,
        method: "GET",
        params: { search: search, category: category, status: status },
      });
      setReports(result.data.result);
    } catch (err) {
      setError(getError(err));
    }
    setLoading(false);
  };

  // runs again every time search, category or status changes
  useEffect(() => {
    getData();
  }, [search, category, status]);

  return (
    <div className="page">
      <h1>Community reports</h1>
      <p className="muted">Search what has already been reported in your area.</p>

      <div className="filters">
        <input
          type="text"
          placeholder="Search by title, description or location"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All categories</option>
          {categories.map((item) => {
            return (
              <option key={item} value={item}>
                {item}
              </option>
            );
          })}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          {statuses.map((item) => {
            return (
              <option key={item} value={item}>
                {item}
              </option>
            );
          })}
        </select>
      </div>

      {loading && <p className="muted">Loading reports...</p>}
      {error && <div className="alert alert-error">{error}</div>}
      {!loading && !error && reports.length === 0 && (
        <div className="card empty">No reports match your search.</div>
      )}

      <div className="grid">
        {reports.map((report) => {
          return <ReportCard key={report._id} report={report} />;
        })}
      </div>
    </div>
  );
};

export default ReadAllReports;

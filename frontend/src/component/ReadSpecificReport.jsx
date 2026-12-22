import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate, useParams } from "react-router-dom";
import StatusBadge from "./StatusBadge";
import {
  API_URL,
  authHeader,
  formatDate,
  getError,
  getUser,
  imageUrl,
  priorities,
  statuses,
} from "../config";

const ReadSpecificReport = () => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // admin panel values
  const [newStatus, setNewStatus] = useState("");
  const [note, setNote] = useState("");
  const [newPriority, setNewPriority] = useState("");
  const [updateText, setUpdateText] = useState("");

  const params = useParams();
  const id = params.id;
  const navigate = useNavigate();
  const user = getUser();

  const getData = async () => {
    try {
      const result = await axios({
        url: `${API_URL}/report/${id}`,
        method: "GET",
      });
      setReport(result.data.result);
      setNewStatus(result.data.result.status);
      setNewPriority(result.data.result.priority);
    } catch (err) {
      setError(getError(err));
    }
    setLoading(false);
  };

  useEffect(() => {
    getData();
  }, [id]);

  const callAdmin = async (url, method, data, successMessage) => {
    setMessage("");
    setError("");
    try {
      await axios({
        url: `${API_URL}${url}`,
        method: method,
        data: data,
        headers: authHeader(),
      });
      setMessage(successMessage);
      getData();
    } catch (err) {
      setError(getError(err));
    }
  };

  const handleStatus = () => {
    callAdmin(
      `/admin/report/${id}/status`,
      "PATCH",
      { status: newStatus, note: note },
      "Status updated",
    );
    setNote("");
  };

  const handlePriority = () => {
    callAdmin(
      `/admin/report/${id}/priority`,
      "PATCH",
      { priority: newPriority },
      "Priority updated",
    );
  };

  const handleUpdate = () => {
    if (!updateText.trim()) {
      setError("Write the update message first");
      return;
    }
    callAdmin(
      `/admin/report/${id}/update`,
      "POST",
      { message: updateText },
      "Update posted",
    );
    setUpdateText("");
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this report?")) return;
    try {
      await axios({
        url: `${API_URL}/report/${id}`,
        method: "DELETE",
        headers: authHeader(),
      });
      navigate(user.role === "admin" ? "/admin" : "/dashboard");
    } catch (err) {
      setError(getError(err));
    }
  };

  if (loading) {
    return <div className="page"><p className="muted">Loading report...</p></div>;
  }
  if (!report) {
    return (
      <div className="page">
        <div className="alert alert-error">{error || "Report not found"}</div>
        <Link className="link" to="/reports">Back to reports</Link>
      </div>
    );
  }

  const isOwner = user && report.reportedBy && report.reportedBy._id === user._id;
  const isAdmin = user && user.role === "admin";

  return (
    <div className="page">
      <Link className="link" to="/reports">Back to reports</Link>

      {error && <div className="alert alert-error">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}

      <div className="detail-layout">
        <div>
          <div className="card">
            <div className="row-between">
              <span className="chip">{report.category}</span>
              <StatusBadge status={report.status} />
            </div>
            <h1>{report.title}</h1>
            {report.image && (
              <img className="detail-image" src={imageUrl(report.image)} alt={report.title} />
            )}
            <p>{report.description}</p>

            <div className="info-list">
              <div>
                <span className="muted small">Location</span>
                <strong>{report.location}</strong>
              </div>
              <div>
                <span className="muted small">Ward</span>
                <strong>{report.wardNumber}</strong>
              </div>
              <div>
                <span className="muted small">Priority</span>
                <strong>{report.priority}</strong>
              </div>
              <div>
                <span className="muted small">Reported by</span>
                <strong>{report.reportedBy ? report.reportedBy.fullName : "Unknown"}</strong>
              </div>
              <div>
                <span className="muted small">Reported on</span>
                <strong>{formatDate(report.createdAt)}</strong>
              </div>
            </div>

            {(isOwner || isAdmin) && (
              <div className="actions">
                {isOwner && report.status === "Pending" && (
                  <Link className="btn btn-primary" to={`/update/${report._id}`}>
                    Edit report
                  </Link>
                )}
                {((isOwner && (report.status === "Pending" || report.status === "Rejected")) || isAdmin) && (
                  <button className="btn btn-danger" onClick={handleDelete}>
                    Delete report
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="card">
            <h2>Updates from administrators</h2>
            {report.adminUpdates.length === 0 && (
              <p className="muted">No updates yet.</p>
            )}
            {report.adminUpdates.map((item) => {
              return (
                <div className="timeline-item" key={item._id}>
                  <p>{item.message}</p>
                  <span className="small muted">
                    {item.updatedBy ? item.updatedBy.fullName : "Admin"} on {formatDate(item.createdAt)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <div className="card">
            <h2>Status history</h2>
            {report.statusHistory.map((item) => {
              return (
                <div className="timeline-item" key={item._id}>
                  <StatusBadge status={item.status} />
                  {item.note && <p>{item.note}</p>}
                  <span className="small muted">{formatDate(item.changedAt)}</span>
                </div>
              );
            })}
          </div>

          {isAdmin && (
            <div className="card">
              <h2>Manage this report</h2>

              <div className="field">
                <label htmlFor="newStatus">Status</label>
                <select id="newStatus" value={newStatus} onChange={(e) => setNewStatus(e.target.value)}>
                  {statuses.map((item) => {
                    return <option key={item} value={item}>{item}</option>;
                  })}
                </select>
              </div>
              <div className="field">
                <label htmlFor="note">Note for the status history (optional)</label>
                <input type="text" id="note" value={note} onChange={(e) => setNote(e.target.value)} />
              </div>
              <button className="btn btn-primary" onClick={handleStatus}>
                Save status
              </button>

              <hr />

              <div className="field">
                <label htmlFor="newPriority">Priority</label>
                <select id="newPriority" value={newPriority} onChange={(e) => setNewPriority(e.target.value)}>
                  {priorities.map((item) => {
                    return <option key={item} value={item}>{item}</option>;
                  })}
                </select>
              </div>
              <button className="btn btn-primary" onClick={handlePriority}>
                Save priority
              </button>

              <hr />

              <div className="field">
                <label htmlFor="updateText">Post an update for the resident</label>
                <textarea
                  id="updateText"
                  rows="3"
                  value={updateText}
                  onChange={(e) => setUpdateText(e.target.value)}
                ></textarea>
              </div>
              <button className="btn btn-primary" onClick={handleUpdate}>
                Post update
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReadSpecificReport;

import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  API_URL,
  authHeader,
  categories,
  getError,
  getUser,
  imageUrl,
  priorities,
} from "../config";

const UpdateReport = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [wardNumber, setWardNumber] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [oldImage, setOldImage] = useState("");
  const [image, setImage] = useState(null);
  const [status, setStatus] = useState("");
  const [ownerId, setOwnerId] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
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
      const report = result.data.result;
      setTitle(report.title);
      setDescription(report.description);
      setCategory(report.category);
      setLocation(report.location);
      setWardNumber(report.wardNumber);
      setPriority(report.priority);
      setOldImage(report.image);
      setStatus(report.status);
      setOwnerId(report.reportedBy ? report.reportedBy._id : "");
    } catch (err) {
      setError(getError(err));
    }
    setLoading(false);
  };

  useEffect(() => {
    getData();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (title.trim().length < 5) {
      setError("Title must be at least 5 characters");
      return;
    }
    if (description.trim().length < 15) {
      setError("Please describe the problem in at least 15 characters");
      return;
    }
    if (!location.trim()) {
      setError("Please enter the location");
      return;
    }
    if (!Number.isInteger(Number(wardNumber)) || Number(wardNumber) < 1 || Number(wardNumber) > 35) {
      setError("Ward number must be a number from 1 to 35");
      return;
    }
    if (image && image.size > 2 * 1024 * 1024) {
      setError("Image must be smaller than 2MB");
      return;
    }

    const data = new FormData();
    data.append("title", title);
    data.append("description", description);
    data.append("category", category);
    data.append("location", location);
    data.append("wardNumber", wardNumber);
    data.append("priority", priority);
    if (image) {
      data.append("image", image);
    }

    setSaving(true);
    try {
      await axios({
        url: `${API_URL}/report/${id}`,
        method: "PATCH",
        data: data,
        headers: authHeader(),
      });
      navigate(`/reports/${id}`);
    } catch (err) {
      setError(getError(err));
    }
    setSaving(false);
  };

  if (loading) {
    return <div className="page"><p className="muted">Loading report...</p></div>;
  }

  // only the owner can edit, and only while the report is Pending
  if (ownerId !== user._id) {
    return (
      <div className="page narrow">
        <div className="alert alert-error">{error || "You can only edit your own reports."}</div>
        <Link className="link" to="/dashboard">Back to dashboard</Link>
      </div>
    );
  }
  if (status !== "Pending") {
    return (
      <div className="page narrow">
        <div className="alert alert-error">
          This report is now "{status}" and can no longer be edited. Only
          pending reports can be changed.
        </div>
        <Link className="link" to={`/reports/${id}`}>Back to the report</Link>
      </div>
    );
  }

  return (
    <div className="page narrow">
      <h1>Edit report</h1>

      <div className="card form-card">
        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="title">Title</label>
            <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>

          <div className="field">
            <label htmlFor="description">Description</label>
            <textarea id="description" rows="5" value={description} onChange={(e) => setDescription(e.target.value)}></textarea>
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="category">Category</label>
              <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
                {categories.map((item) => {
                  return <option key={item} value={item}>{item}</option>;
                })}
              </select>
            </div>
            <div className="field">
              <label htmlFor="priority">Priority</label>
              <select id="priority" value={priority} onChange={(e) => setPriority(e.target.value)}>
                {priorities.map((item) => {
                  return <option key={item} value={item}>{item}</option>;
                })}
              </select>
            </div>
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="location">Location</label>
              <input type="text" id="location" value={location} onChange={(e) => setLocation(e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="ward">Ward number</label>
              <input type="number" id="ward" min="1" max="35" value={wardNumber} onChange={(e) => setWardNumber(e.target.value)} />
            </div>
          </div>

          <div className="field">
            <label htmlFor="image">Replace photo (optional)</label>
            {oldImage && !image && (
              <img className="preview" src={imageUrl(oldImage)} alt="Current" />
            )}
            <input type="file" id="image" accept="image/*" onChange={(e) => setImage(e.target.files[0] || null)} />
            {image && <img className="preview" src={URL.createObjectURL(image)} alt="Selected" />}
          </div>

          <button className="btn btn-primary" disabled={saving}>
            {saving ? "Saving..." : "Save changes"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateReport;

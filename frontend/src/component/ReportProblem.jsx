import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API_URL, authHeader, categories, getError, priorities } from "../config";

const ReportProblem = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [wardNumber, setWardNumber] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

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
    if (!category) {
      setError("Please choose a category");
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

    // FormData is used because we are sending a file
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

    setLoading(true);
    try {
      await axios({
        url: `${API_URL}/report`,
        method: "POST",
        data: data,
        headers: authHeader(),
      });
      navigate("/dashboard");
    } catch (err) {
      setError(getError(err));
    }
    setLoading(false);
  };

  return (
    <div className="page narrow">
      <h1>Report a problem</h1>
      <p className="muted">
        The more detail you give, the faster administrators can act.
      </p>

      <div className="card form-card">
        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="title">Title</label>
            <input
              type="text"
              id="title"
              placeholder="Example: Large pothole near the bus stop"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              rows="5"
              placeholder="What is the problem and how long has it been there?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            ></textarea>
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="category">Category</label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">Choose a category</option>
                {categories.map((item) => {
                  return (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  );
                })}
              </select>
            </div>
            <div className="field">
              <label htmlFor="priority">Priority</label>
              <select
                id="priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                {priorities.map((item) => {
                  return (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="location">Location</label>
              <input
                type="text"
                id="location"
                placeholder="Street, tole or landmark"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="ward">Ward number</label>
              <input
                type="number"
                id="ward"
                min="1"
                max="35"
                value={wardNumber}
                onChange={(e) => setWardNumber(e.target.value)}
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="image">Photo (optional, up to 2MB)</label>
            <input
              type="file"
              id="image"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0] || null)}
            />
            {image && (
              <img
                className="preview"
                src={URL.createObjectURL(image)}
                alt="Selected"
              />
            )}
          </div>

          <button className="btn btn-primary" disabled={loading}>
            {loading ? "Submitting..." : "Submit report"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ReportProblem;

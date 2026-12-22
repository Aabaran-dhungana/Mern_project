// things used in many files
export const API_URL = "http://localhost:8000";

export const categories = [
  "Road Damage",
  "Garbage",
  "Streetlight",
  "Drainage",
  "Water Supply",
  "Public Infrastructure",
  "Public Safety",
  "Other",
];
export const priorities = ["Low", "Medium", "High"];
export const statuses = [
  "Pending",
  "Under Review",
  "In Progress",
  "Resolved",
  "Rejected",
];

export const getToken = () => {
  return localStorage.getItem("token");
};

export const getUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

// send this header with every request that needs login
export const authHeader = () => {
  return { Authorization: `Bearer ${getToken()}` };
};

export const imageUrl = (path) => {
  return path ? `${API_URL}${path}` : "";
};

export const getError = (error) => {
  return error?.response?.data?.message || "Something went wrong. Is the backend running?";
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

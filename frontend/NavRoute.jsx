import { Route, Routes } from "react-router-dom";
import Home from "./src/component/Home";
import About from "./src/component/About";
import ReportProblem from "./src/component/ReportProblem";
import ReadAllReports from "./src/component/ReadAllReports";
import ReadSpecificReport from "./src/component/ReadSpecificReport";
import UpdateReport from "./src/component/UpdateReport";
import Dashboard from "./src/component/Dashboard";
import AdminDashboard from "./src/component/AdminDashboard";
import Login from "./src/component/Login";
import Register from "./src/component/Register";
import ProtectedRoute from "./src/component/ProtectedRoute";

const NavRoute = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/register" element={<Register />}></Route>
        <Route path="/reports" element={<ReadAllReports />}></Route>
        <Route path="/reports/:id" element={<ReadSpecificReport />}></Route>

        <Route
          path="/report-problem"
          element={
            <ProtectedRoute>
              <ReportProblem />
            </ProtectedRoute>
          }
        ></Route>
        <Route
          path="/update/:id"
          element={
            <ProtectedRoute>
              <UpdateReport />
            </ProtectedRoute>
          }
        ></Route>
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        ></Route>
        <Route
          path="/admin"
          element={
            <ProtectedRoute adminOnly={true}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        ></Route>

        <Route
          path="*"
          element={<div className="page"><h1>Page not found</h1></div>}
        ></Route>
      </Routes>
    </div>
  );
};

export default NavRoute;

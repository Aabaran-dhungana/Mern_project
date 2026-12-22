import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";
import { formatDate, imageUrl } from "../config";

const ReportCard = ({ report }) => {
  return (
    <div className="card report-card">
      {report.image ? (
        <img
          className="report-card-image"
          src={imageUrl(report.image)}
          alt={report.title}
        />
      ) : (
        <div className="report-card-image no-image">{report.category}</div>
      )}
      <div className="report-card-body">
        <div className="row-between">
          <span className="chip">{report.category}</span>
          <StatusBadge status={report.status} />
        </div>
        <h3>{report.title}</h3>
        <p className="muted clamp">{report.description}</p>
        <p className="small">
          {report.location}, Ward {report.wardNumber}
        </p>
        <div className="row-between">
          <span className="small muted">
            {formatDate(report.createdAt)} | {report.priority} priority
          </span>
          <Link className="link" to={`/reports/${report._id}`}>
            View details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ReportCard;

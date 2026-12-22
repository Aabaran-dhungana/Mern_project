import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="page narrow">
      <h1>About CommunityFix</h1>
      <p className="lead">
        A broken streetlight, a pothole that keeps growing, garbage nobody
        collects. Most neighbourhood problems are known to everyone and
        reported by no one. CommunityFix gives residents one clear place to
        report them.
      </p>

      <div className="card">
        <h2>What the platform does</h2>
        <p>
          Residents describe a problem, add a photo and mark the exact location
          and ward. The report goes to the administrators, who review it, set a
          priority and update the status until the problem is resolved. Every
          change is saved, so you can always see what happened and when.
        </p>
      </div>

      <div className="card">
        <h2>Problems we focus on</h2>
        <p>
          Road damage and potholes, garbage accumulation, broken streetlights,
          drainage problems, water supply issues, damaged public infrastructure
          and public safety hazards across towns and wards in Nepal.
        </p>
      </div>

      <div className="card">
        <h2>How it helps communities</h2>
        <p>
          Reports are public, so neighbours can see what has already been
          reported and avoid duplicates. Local authorities get an organised list
          of problems with locations and priorities instead of scattered phone
          calls. Everyone can follow progress until a problem is fixed.
        </p>
      </div>

      <Link to="/report-problem" className="btn btn-primary">
        Report a problem
      </Link>
    </div>
  );
};

export default About;

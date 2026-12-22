import Navbar from "../Navbar";
import NavRoute from "../NavRoute";
import "./App.css";

const App = () => {
  return (
    <div>
      <Navbar />
      <NavRoute />
      <footer className="footer">
        CommunityFix. Report it, track it, fix it together.
      </footer>
    </div>
  );
};

export default App;

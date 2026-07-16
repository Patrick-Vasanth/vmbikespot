import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./Pages/LandingPage/LandingPage";
import Service from "./Pages/Service/Service";

function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/service" element={<Service />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import RegistrationForm from "./RegistrationForm";
import DoctorList from "./DoctorList";
import DoctorDetails from "./DoctorDetails";
import Dashboard from "./Dashboard";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-300">
        <Routes>
          <Route path="/" element={<RegistrationForm />} />
          <Route path="/doctors" element={<DoctorList />} />
          <Route
            path="/doctor/:id"
            element={
              <RouteWrapper Component={DoctorDetails} paramKey="id" />
            }
          />
          <Route
            path="/dashboard/:id"
            element={
              <RouteWrapper Component={Dashboard} paramKey="id" />
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

// Helper to inject route param as prop
import { useParams } from "react-router-dom";
function RouteWrapper({ Component, paramKey }) {
  const params = useParams();
  return <Component doctorId={params[paramKey]} />;
}

export default App;
import React, { useEffect, useState } from "react";

const Dashboard = ({ doctorId }) => {
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!doctorId) return;
    setLoading(true);
    fetch(
      `http://199.192.26.248:8000/sap/opu/odata/sap/ZCDS_C_TEST_REGISTER_NEW_CDS/ZCDS_C_TEST_REGISTER_NEW(guid'${doctorId}')`,
      {
        headers: {
          Accept: "application/json",
        },
      }
    )
      .then((res) => res.json())
      .then((data) => {
        setDoctor(data?.d || data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [doctorId]);

  if (!doctorId) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-blue-300">
        <div className="text-gray-500 text-2xl">No doctor selected.</div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-blue-300">
        <div className="text-blue-600 text-2xl">Loading...</div>
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-blue-300">
        <div className="text-red-500 text-2xl">Doctor not found.</div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-blue-300">
      <h1 className="text-4xl md:text-5xl font-extrabold text-blue-800 drop-shadow-lg text-center">
        Welcome Dr. {doctor.Name}
      </h1>
    </div>
  );
};

export default Dashboard;
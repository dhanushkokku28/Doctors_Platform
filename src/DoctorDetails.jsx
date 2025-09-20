import React, { useEffect, useState } from "react";

const DoctorDetails = ({ doctorId }) => {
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
        // Adjust path if needed based on API response
        setDoctor(data?.d || data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [doctorId]);

  if (!doctorId) {
    return (
      <div className="flex items-center justify-center min-h-[200px]">
        <div className="text-gray-500">No doctor selected.</div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[200px]">
        <div className="text-blue-600">Loading...</div>
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="flex items-center justify-center min-h-[200px]">
        <div className="text-red-500">Doctor not found.</div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-[300px] bg-gradient-to-br from-blue-100 to-blue-300">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-lg">
        <h2 className="text-2xl font-bold mb-4 text-blue-700 text-center">
          Doctor Details
        </h2>
        <div className="space-y-3">
          <div>
            <span className="font-semibold">Name:</span> {doctor.Name}
          </div>
          <div>
            <span className="font-semibold">Email:</span> {doctor.Email}
          </div>
          <div>
            <span className="font-semibold">Phone No:</span> {doctor.PhoneNo}
          </div>
          <div>
            <span className="font-semibold">Whatsapp No:</span> {doctor.WhatsappNo}
          </div>
          <div>
            <span className="font-semibold">Gender:</span> {doctor.Gender}
          </div>
          <div>
            <span className="font-semibold">Age:</span> {doctor.Age} {doctor.AgeUnit}
          </div>
          <div>
            <span className="font-semibold">Country Code:</span> {doctor.CountryCode}
          </div>
          <div>
            <span className="font-semibold">Practising From:</span>{" "}
            {doctor.PractisingMonth && doctor.PractisingYear
              ? `${doctor.PractisingMonth}/${doctor.PractisingYear}`
              : "-"}
          </div>
          <div>
            <span className="font-semibold">Doctor ID (GUID):</span> {doctor.Guid}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDetails;
import React, { useEffect, useState } from "react";

const DoctorList = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(
      "http://199.192.26.248:8000/sap/opu/odata/sap/ZCDS_C_TEST_REGISTER_NEW_CDS/ZCDS_C_TEST_REGISTER_NEW",
      {
        headers: {
          Accept: "application/json",
        },
      }
    )
      .then((res) => res.json())
      .then((data) => {
        // Adjust the path below if the API response structure is different
        const list =
          data?.d?.results ||
          data?.d ||
          data?.results ||
          Array.isArray(data) ? data : [];
        setDoctors(list);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-blue-300">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-4xl">
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-700">
          Doctors List
        </h2>
        {loading ? (
          <div className="text-center text-blue-600">Loading...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-200 rounded">
              <thead>
                <tr className="bg-blue-100">
                  <th className="px-4 py-2 border-b">Doctor ID</th>
                  <th className="px-4 py-2 border-b">Name</th>
                  <th className="px-4 py-2 border-b">Email</th>
                  <th className="px-4 py-2 border-b">Gender</th>
                  <th className="px-4 py-2 border-b">Practising From</th>
                </tr>
              </thead>
              <tbody>
                {doctors.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-4">
                      No doctors found.
                    </td>
                  </tr>
                ) : (
                  doctors.map((doc) => (
                    <tr key={doc.Guid || doc.DoctorID} className="hover:bg-blue-50">
                      <td className="px-4 py-2 border-b">{doc.Guid || doc.DoctorID}</td>
                      <td className="px-4 py-2 border-b">{doc.Name}</td>
                      <td className="px-4 py-2 border-b">{doc.Email}</td>
                      <td className="px-4 py-2 border-b">{doc.Gender}</td>
                      <td className="px-4 py-2 border-b">
                        {doc.PractisingMonth && doc.PractisingYear
                          ? `${doc.PractisingMonth}/${doc.PractisingYear}`
                          : "-"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorList;
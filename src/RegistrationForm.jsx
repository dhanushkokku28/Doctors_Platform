import React, { useEffect, useState } from "react";

const genderOptions = [
  { label: "Male", value: "M" },
  { label: "Female", value: "F" },
  { label: "Others", value: "O" },
];

const RegistrationForm = () => {
  const [form, setForm] = useState({
    Name: "",
    PhoneNo: "",
    WhatsappNo: "",
    Email: "",
    Gender: "",
    Age: "",
    CountryCode: "",
    PractisingMonth: "",
    PractisingYear: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleGender = (value) => {
    setForm({ ...form, Gender: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      NameUpper: form.Name.toUpperCase(),
      AgeUnit: "Y",
    };

    try {
      const res = await fetch(
        "http://199.192.26.248:8000/sap/opu/odata/sap/ZCDS_C_TEST_REGISTER_NEW_CDS/ZCDS_C_TEST_REGISTER_NEW",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        }
      );
      if (res.ok) {
        alert("Doctor is registered!");
        setForm({
          Name: "",
          PhoneNo: "",
          WhatsappNo: "",
          Email: "",
          Gender: "",
          Age: "",
          CountryCode: "",
          PractisingMonth: "",
          PractisingYear: "",
        });
      } else {
        alert("Registration failed.");
      }
    } catch (err) {
      alert("Error occurred during registration.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <form
        className="w-full max-w-md bg-white rounded-2xl shadow p-6 pt-4 relative"
        onSubmit={handleSubmit}
      >
        {/* Step Indicator */}
        <div className="flex flex-col items-center mb-4">
          <div className="w-full flex items-center mb-2">
            <div className="flex-1 h-1 bg-orange-400 rounded" />
            <div className="flex-1 h-1 bg-gray-200 rounded ml-1" />
          </div>
          <div className="text-xs text-gray-400 mb-1">2/4</div>
        </div>
        <div className="text-center mb-2">
          <div className="text-xl font-bold text-gray-800">Basic Details</div>
          <div className="text-gray-400 text-sm">
            Feel free to fill your details
          </div>
        </div>
        {/* Name */}
        <div className="mb-3">
          <label className="block text-sm text-gray-500 mb-1">Full Name</label>
          <input
            type="text"
            name="Name"
            value={form.Name}
            onChange={handleChange}
            required
            className="w-full border border-gray-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
            placeholder="Name"
          />
        </div>
        {/* Email */}
        <div className="mb-3">
          <label className="block text-sm text-gray-500 mb-1">Email ID</label>
          <input
            type="email"
            name="Email"
            value={form.Email}
            onChange={handleChange}
            required
            className="w-full border border-gray-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
            placeholder="Email ID"
          />
        </div>
        {/* Gender */}
        <div className="mb-3">
          <label className="block text-sm text-gray-500 mb-1">Gender</label>
          <div className="flex gap-2">
            {genderOptions.map((g) => (
              <button
                type="button"
                key={g.value}
                onClick={() => handleGender(g.value)}
                className={`px-4 py-1 rounded-full border transition
                  ${
                    form.Gender === g.value
                      ? "bg-orange-400 text-white border-orange-400"
                      : "bg-white text-orange-400 border-orange-400"
                  }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>
        {/* Practising From */}
        <div className="mb-6">
          <label className="block text-sm text-gray-500 mb-1">
            Practicing From
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              name="PractisingMonth"
              value={form.PractisingMonth}
              onChange={handleChange}
              placeholder="Months"
              className="w-1/2 border border-gray-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            <input
              type="text"
              name="PractisingYear"
              value={form.PractisingYear}
              onChange={handleChange}
              placeholder="Years"
              className="w-1/2 border border-gray-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>
        </div>
        {/* Hidden fields for API */}
        <input type="hidden" name="PhoneNo" value={form.PhoneNo} />
        <input type="hidden" name="WhatsappNo" value={form.WhatsappNo} />
        <input type="hidden" name="Age" value={form.Age} />
        <input type="hidden" name="CountryCode" value={form.CountryCode} />
        {/* Arrow Button */}
        <div className="flex justify-center">
          <button
            type="submit"
            className="bg-white border border-orange-400 rounded-full p-3 shadow hover:bg-orange-50 transition"
          >
            <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
              <path
                d="M5 12h14M13 6l6 6-6 6"
                stroke="#ff9100"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
};

const Dashboard = ({ doctorId }) => {
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!doctorId) return;
    fetch(
      `http://199.192.26.248:8000/sap/opu/odata/sap/ZCDS_C_TEST_REGISTER_NEW_CDS/ZCDS_C_TEST_REGISTER_NEW(guid'${doctorId}')`,
      { headers: { Accept: "application/json" } }
    )
      .then((res) => res.json())
      .then((data) => {
        setDoctor(data?.d || data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [doctorId]);

  if (!doctorId) return <div>No doctor selected.</div>;
  if (loading) return <div>Loading...</div>;
  if (!doctor) return <div>Doctor not found.</div>;

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-blue-300">
      <h1 className="text-4xl font-extrabold text-blue-800 text-center">
        Welcome Dr. {doctor.Name}
      </h1>
    </div>
  );
};

export default RegistrationForm;
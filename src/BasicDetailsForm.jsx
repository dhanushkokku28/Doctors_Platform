import React, { useState } from "react";

const months = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
];
const years = Array.from({ length: 40 }, (_, i) => `${1985 + i}`);

const genders = [
  { label: "Male", value: "M" },
  { label: "Female", value: "F" },
  { label: "Others", value: "O" },
];

const BasicDetailsForm = ({ onNext }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    gender: "",
    month: "",
    year: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleGender = (value) => {
    setForm({ ...form, gender: value });
    console.log("Selected gender:", value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onNext) onNext(form);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-white px-2">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white rounded-2xl shadow-none p-0 flex flex-col gap-0 text-center"
      >
        {/* Progress Indicator */}
        <div className="pt-6 px-6">
          <div className="flex items-center mb-3">
            <div className="flex-1 h-1 bg-orange-400 rounded" style={{ maxWidth: "30%" }} />
            <div className="flex-1 h-1 bg-gray-200 rounded" />
          </div>
          <div className="text-center text-base font-semibold mb-1">
            2<sup className="text-xs align-super text-gray-400">/4</sup>
          </div>
        </div>

        {/* Section Title */}
        <div className="text-center mb-2">
          <div className="text-2xl font-bold text-gray-900">Basic Details</div>
          <div className="text-gray-400 text-base mt-1 font-medium">
            Feel free to fill your details
          </div>
        </div>

        <div className="flex flex-col gap-4 px-6 pt-2 pb-8">
          {/* Full Name */}
          <div className="text-left">
            <label className="block text-base text-gray-700 mb-1 font-medium">Full Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Name"
              required
              className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400 text-base placeholder-gray-400"
            />
          </div>

          {/* Email ID */}
          <div className="text-left">
            <label className="block text-base text-gray-700 mb-1 font-medium">Email ID</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email ID"
              required
              className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400 text-base placeholder-gray-400"
            />
          </div>

          {/* Gender */}
          <div className="text-left">
            <label className="block text-base text-gray-700 mb-1 font-medium">Gender</label>
            <div className="flex gap-3">
              {genders.map((g) => (
                <button
                  type="button"
                  key={g.value}
                  onClick={() => handleGender(g.value)}
                  className={`px-5 py-2 rounded-full border font-semibold shadow-sm transition
                    ${
                      form.gender === g.value
                        ? "bg-orange-400 text-white border-orange-400"
                        : "bg-white text-orange-400 border-orange-400 hover:bg-orange-50"
                    }`}
                  style={{ minWidth: 90 }}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          {/* Practicing From */}
          <div className="text-left">
            <label className="block text-base text-gray-700 mb-1 font-medium">Practicing From</label>
            <div className="flex gap-3">
              <select
                name="month"
                value={form.month}
                onChange={handleChange}
                className="w-1/2 border border-gray-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400 text-base placeholder-gray-400"
              >
                <option value="">Months</option>
                {months.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
              <select
                name="year"
                value={form.year}
                onChange={handleChange}
                className="w-1/2 border border-gray-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400 text-base placeholder-gray-400"
              >
                <option value="">Years</option>
                {years.map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Next Button */}
        <div className="flex justify-center pb-8">
          <button
            type="submit"
            className="flex items-center justify-center bg-white border-none rounded-full shadow-lg w-16 h-16 transition hover:shadow-xl"
            style={{ boxShadow: "0 4px 16px 0 rgba(0,0,0,0.08)" }}
          >
            <svg width="32" height="32" fill="none" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="12" fill="white" />
              <path
                d="M5 12h14M13 6l6 6-6 6"
                stroke="#7B61FF"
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

export default BasicDetailsForm;
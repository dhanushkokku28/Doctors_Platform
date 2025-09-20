import React, { useState } from "react";
import { FiBell, FiSearch, FiX } from "react-icons/fi";
import { FaQrcode, FaSyringe, FaCalendarAlt, FaClinicMedical, FaAmbulance, FaUserNurse } from "react-icons/fa";

const DashboardHome = ({ name = "Pooja" }) => {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle login logic here
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-300 p-4">
      {/* Header */}
      <div className="flex items-center justify-between mt-2 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-300 overflow-hidden">
            {/* Profile image placeholder */}
            {/* <img src="..." alt="profile" className="w-full h-full object-cover" /> */}
          </div>
          <div>
            <div className="text-gray-600 text-sm">Hello,</div>
            <div className="text-2xl font-extrabold text-gray-900">{name}!</div>
          </div>
        </div>
        <button className="text-gray-500 text-2xl">
          <FiBell />
        </button>
      </div>

      {/* Search Bar */}
      <div className="mb-4">
        <div className="flex items-center bg-white rounded-xl shadow px-4 py-2">
          <FiSearch className="text-purple-400 text-xl mr-2" />
          <input
            type="text"
            placeholder="Search..."
            className="flex-1 bg-transparent outline-none text-gray-700 placeholder-purple-300"
          />
        </div>
      </div>

      {/* Banner */}
      <div className="relative mb-6">
        <div className="bg-blue-400 rounded-2xl p-4 flex items-center gap-4 shadow-md">
          <div>
            <div className="text-white font-bold text-lg leading-snug">Stay Safe<br />Stay Healthy!</div>
            <div className="text-blue-100 text-sm mt-1">An apple a day keeps the doctor away.</div>
          </div>
          <img
            src="https://cdn.pixabay.com/photo/2017/01/31/13/14/doctor-2027768_1280.png"
            alt="doctor"
            className="w-20 h-20 object-contain"
          />
        </div>
        <button className="absolute top-2 right-2 text-orange-400 bg-white rounded-full p-1 shadow">
          <FiX />
        </button>
      </div>

      {/* At your Fingertip */}
      <div>
        <div className="text-xl font-bold text-gray-800 mb-4">At your Fingertip</div>
        <div className="grid grid-cols-3 gap-4">
          <div className="flex flex-col items-center justify-center bg-orange-400 text-white rounded-2xl p-4 shadow font-semibold">
            <FaQrcode className="text-2xl mb-2" />
            Scan
          </div>
          <div className="flex flex-col items-center justify-center bg-white text-blue-400 rounded-2xl p-4 shadow font-semibold">
            <FaSyringe className="text-2xl mb-2" />
            Vaccine
          </div>
          <div className="flex flex-col items-center justify-center bg-white text-blue-400 rounded-2xl p-4 shadow font-semibold">
            <FaCalendarAlt className="text-2xl mb-2" />
            My Bookings
          </div>
          <div className="flex flex-col items-center justify-center bg-white text-blue-400 rounded-2xl p-4 shadow font-semibold">
            <FaClinicMedical className="text-2xl mb-2" />
            Clinic
          </div>
          <div className="flex flex-col items-center justify-center bg-white text-blue-400 rounded-2xl p-4 shadow font-semibold">
            <FaAmbulance className="text-2xl mb-2" />
            Ambulance
          </div>
          <div className="flex flex-col items-center justify-center bg-white text-blue-400 rounded-2xl p-4 shadow font-semibold">
            <FaUserNurse className="text-2xl mb-2" />
            Nurse
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
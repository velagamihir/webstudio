import React, { useEffect, useState } from "react";
import axios from "axios";

const Profile = () => {
  const [profileData, setProfileData] = useState([]);

  const fetchProfiles = async () => {
    try {
      const data = await axios.get("http://localhost:5000/profiles");
      setProfileData(data.data.data);
    } catch (err) {
      const message =
        err.response?.data?.message || err.message || "Unknown Error";
      alert(`Alert: ${message}`);
    }
  };

  useEffect(() => {
    fetchProfiles();
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#F5F7FA] px-10 py-6">
      {/* NAVBAR */}
      <nav className="bg-[#0A2342] h-14 flex items-center px-6 shadow-md rounded-xl mb-10">
        <h1 className="text-white text-lg font-semibold tracking-wide">
          Profiles
        </h1>
      </nav>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {profileData.map((data, index) => (
          <div
            key={index}
            className="hover:scale-[1.03] hover:border-[#0A2342] border-transparent border-2 transition-all duration-500 rounded-xl"
          >
            <a
              href={`./pics/${data.photoname}`}
              target="_blank"
              className="group relative block rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all"
            >
              {/* Image */}
              <img
                alt=""
                src={`./pics/${data.photoname}`}
                className="absolute inset-0 h-full w-full object-cover opacity-80 group-hover:opacity-50 transition-all"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/30 to-black/80"></div>

              {/* Content */}
              <div className="relative p-6">
                <p className="text-sm font-medium tracking-widest text-pink-400 uppercase">
                  {data.designation}
                </p>

                <p className="text-xl font-bold text-white sm:text-2xl transition-all duration-500 group-hover:translate-y-1">
                  {data.name}
                </p>

                {/* Reveal Content */}
                <div className="mt-40 opacity-0 translate-y-6 transition-all duration-700 group-hover:opacity-100 group-hover:translate-y-0">
                  <p className="text-sm text-gray-200">{data.qualification}</p>
                </div>
              </div>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Profile;

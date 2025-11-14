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
        err.response.data.message || err.message || "Unknown Error";
      alert(`Alert: ${message}`);
    }
  };
  useEffect(() => {
    fetchProfiles();
  }, []);
  return (
    <div className="h-dvh w-dvw bg-[#F5F7FA]">
      <nav className="bg-[#0A2342] flex justify-center h-8 align-center">
        <p className="text-white">Profiles</p>
      </nav>
      <div className="grid grid-cols-3 gap-16 ms-5 mt-5">
        {profileData.map((data, index) => (
          <div className="hover:scale-102 transition-all duration-700">
            <a
              href={`./pics/${data.photoname}`}
              className="group relative block bg-black"
              target="_blank"
            >
              <img
                alt=""
                src={`./pics/${data.photoname}`}
                class="absolute inset-0 h-full w-full object-cover opacity-75 transition-opacity group-hover:opacity-50 "
              />

              <div class="relative p-4 sm:p-6 lg:p-8">
                <p class="text-sm font-medium tracking-widest text-pink-500 uppercase">
                  {data.designation}
                </p>

                <p class="text-xl font-bold text-white sm:text-2xl">
                  {data.name}
                </p>

                <div class="mt-32 sm:mt-48 lg:mt-64">
                  <div class="translate-y-8 transform opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                    <p class="text-sm text-white"></p>
                  </div>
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

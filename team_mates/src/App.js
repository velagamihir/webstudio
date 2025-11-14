import React from "react";
import { Route, Routes } from "react-router-dom";
import Profile from "./Components/Profile";
import "./output.css";
import Test from "./Components/Test";
export default function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Profile />} />
        <Route path="/test" element={<Test />} />
      </Routes>
    </div>
  );
}

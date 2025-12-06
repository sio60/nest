import React from "react";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import WriteLetterPage from "./pages/WriteLetterPage.jsx";
import NestOwnerPage from "./pages/NestOwnerPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/n/:nestId" element={<WriteLetterPage />} />
      <Route path="/n/:nestId/owner" element={<NestOwnerPage />} />
    </Routes>
  );
}

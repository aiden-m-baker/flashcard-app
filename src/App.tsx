import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route} from "react-router";
import StudyPage from "./pages/StudyPage";
import TestPage from "./pages/TestPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StudyPage  />} />
        <Route path="/test" element={<TestPage />} />
      </Routes>
    </BrowserRouter>
  );
}

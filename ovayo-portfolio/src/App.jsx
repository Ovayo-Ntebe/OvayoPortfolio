/*import { BrowserRouter, Routes, Route } from "react-router-dom";
import Portfolio from "./pages/Portfolio";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Portfolio />} />

        <Route path="/about" element={<About />} />
    <Route path="/work/:slug" element={<ProjectDetail />} />
    <Route path="/awards" element={<AwardsDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App; */

import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Portfolio from "./pages/Portfolio";
import About from "./pages/About";
import ProjectDetail from "./pages/ProjectDetail";
import AwardsDetail from "./pages/AwardsDetail";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Portfolio />} />
          <Route path="about" element={<About />} />
          <Route path="work/:slug" element={<ProjectDetail />} />
          <Route path="awards" element={<About />} />
          <Route path="awards/:id" element={<AwardsDetail />} />
          <Route path="experience" element={<Portfolio />} />
          <Route path="contact" element={<Portfolio />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
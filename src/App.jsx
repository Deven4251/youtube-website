import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./navbar/Navbar";
import "./App.css";

import LearningPaths from "./Components/LearningPaths/LearningPaths";
import Tutorials from "./Components/Tutorials/Tutorials";
import Projects from "./Components/Projects/Projects";
import Resources from "./Components/Tutorials/Resources";
import Contact from "./Components/Contact/Contact";
import Footer from "./Components/Footer/Footer";
import Hero from "./Components/Hero/Hero";

import AdminLogin from "./pages/Admin/AdminLogin";
import ProtectedRoute from "./pages/Admin/ProtectedRoute";
import AdminDashboard from "./pages/Admin/AdminDashboard";

function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <LearningPaths />
        <Tutorials />
        <Projects />
        <Resources />
        <Contact />
        <Footer />
      </main>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<AdminLogin />} />

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

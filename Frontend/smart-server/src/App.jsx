import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AuthForm from "./components/Authform";
import Home from "./components/Home";
import Dashboard from "./components/Dashboard";
import PdfUpload from "./components/pdfupload.jsx"// ✅ Import the new page
import "./App.css";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/auth"
          element={
            isAuthenticated ? (
              <Dashboard onLogout={handleLogout} />
            ) : (
              <AuthForm onAuthSuccess={handleLoginSuccess} />
            )
          }
        />
        <Route path="/upload" element={<PdfUpload />} /> {/* ✅ New route */}
      </Routes>
    </Router>
  );
}

export default App;

import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import "./styles/App.css";
import Home from "./pages/Home.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Leads from "./pages/Leads.jsx";

function App() {
  const { isLoading } = useAuth0();

  useEffect(() => {
    fetch("http://localhost:5000/api/test")
      .then((res) => res.json())
      .then((data) => console.log("Backend response:", data))
      .catch((err) => console.error("Error fetching API:", err));
  }, []);

  if (isLoading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '100vh',
        fontSize: '1.5rem',
        color: 'var(--accent-primary)'
      }}>
        Loading...
      </div>
    );
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <img className="sales-image" src="./DealFlow.png" alt="DealFlow Logo" />
        <h1 className="app-title">Sales Lead Generator</h1>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />}/>
          <Route path="/leads" element={<Leads />} />
        </Routes>
      </main>

      <footer className="app-footer">
        <p>© {new Date().getFullYear()} DealFlow – AI-powered Sales Lead Generator</p>
      </footer>
    </div>
  );
}

export default App;
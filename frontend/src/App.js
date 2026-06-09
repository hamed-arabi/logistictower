import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "@/pages/Dashboard";
import { Toaster } from "@/components/ui/sonner";
import { AppProvider } from "@/context/AppContext";

function App() {
  return (
    <AppProvider>
      <div className="App font-sans">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/shipments" element={<Dashboard activeNav="shipments" />} />
            <Route path="/road" element={<Dashboard activeNav="road" />} />
            <Route path="/rail" element={<Dashboard activeNav="rail" />} />
            <Route path="/events" element={<Dashboard activeNav="events" />} />
            <Route path="/contractors" element={<Dashboard activeNav="contractors" />} />
            <Route path="/inventory" element={<Dashboard activeNav="inventory" />} />
            <Route path="/analytics" element={<Dashboard activeNav="analytics" />} />
          </Routes>
        </BrowserRouter>
        <Toaster richColors position="top-right" />
      </div>
    </AppProvider>
  );
}

export default App;

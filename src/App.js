import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import CustomerSummary from "./components/CustomerSummary";
import MonthlyBreakdown from "./components/MonthlyBreakdown";
import NavigationBar from "./components/NavigationBar";

/* Root App Component */

function App() {
  return (
    <BrowserRouter>
      <NavigationBar />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/summary" element={<CustomerSummary />} />
        <Route path="/monthly" element={<MonthlyBreakdown />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
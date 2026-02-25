import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "../layout/Mainlayout";
import Dashboard from "../components/Dashboard";
import CustomerSummary from "../components/CustomerSummary";
import MonthlyBreakdown from "../components/MonthlyBreakdown";

const Router = () => {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/customersummary" element={<CustomerSummary />} />
          <Route path="/monthly" element={<MonthlyBreakdown />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
};

export default Router;
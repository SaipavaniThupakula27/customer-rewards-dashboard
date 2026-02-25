import { render, screen } from "@testing-library/react";
import Dashboard from "../components/Dashboard";

describe("Dashboard Component", () => {

  test("renders all stat card titles", () => {
    render(<Dashboard />);

    expect(screen.getByText("Total Transactions")).toBeInTheDocument();
    expect(screen.getByText("Total Amount")).toBeInTheDocument();
    expect(screen.getByText("Total Reward Points")).toBeInTheDocument();
  });

  test("renders monthly reward graph title", () => {
    render(<Dashboard />);
    expect(screen.getByText("Monthly Reward Points")).toBeInTheDocument();
  });

});
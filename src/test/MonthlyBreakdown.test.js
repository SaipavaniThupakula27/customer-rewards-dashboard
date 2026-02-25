import { render, screen } from "@testing-library/react";
import MonthlyBreakdown from "../components/MonthlyBreakdown";

describe("MonthlyBreakdown Component", () => {

  test("renders Monthly Breakdown heading", () => {
    render(<MonthlyBreakdown />);
    expect(screen.getByText(/Monthly Breakdown/i)).toBeInTheDocument();
  });

});
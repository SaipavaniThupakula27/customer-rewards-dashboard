import React, { useEffect, useState } from "react";
import { getTransactions } from "../services/rewardsService";
import { prepareRewardsData } from "../utils/rewardHelper";

const CustomerSummary = () => {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("Customer Summary tab loaded");
    debugger;

    setLoading(true);

    getTransactions().then((transactions) => {
      const formatted = prepareRewardsData(transactions);
      setData(formatted);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return <p>Loading Customer Summary...</p>;
  }

  return (
    <div className="table-container">
      {/* CUSTOMER SUMMARY TAB CONTENT */}
      <h3>Customer Summary</h3>

      <table>
        <thead>
          <tr>
            <th>Customer Name</th>
            <th>Total Amount ($)</th>
            <th>Total Reward Points</th>
          </tr>
        </thead>
        <tbody>
          {Object.values(data).map((customer, index) => (
            <tr key={index}>
              <td>{customer.name}</td>
              <td>{customer.totalAmount}</td>
              <td>{customer.totalRewardPoints}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CustomerSummary
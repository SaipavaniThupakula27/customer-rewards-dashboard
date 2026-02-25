import React, { useMemo } from "react";
import { Grid, Card, CardContent, Typography, Box } from "@mui/material";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

// ✅ Correct icon imports (default exports)
import BarChartIcon from "@mui/icons-material/BarChart";
import AssessmentIcon from "@mui/icons-material/Assessment";

import StatCard from "../components/StatCard";
import { mockTransactions } from "../data/mockTransactions";
import { calculateRewardPoints } from "../utils/rewardCalculator";

const Dashboard = () => {

  const analytics = useMemo(() => {
    let totalTransactions = mockTransactions.length;
    let totalAmount = 0;
    let totalRewardPoints = 0;

    const monthlyMap = {};

    mockTransactions.forEach((transaction) => {
      totalAmount += transaction.amount;

      const points = calculateRewardPoints(transaction.amount);
      totalRewardPoints += points;

      const month = new Date(transaction.date).toLocaleString("default", {
        month: "short",
      });

      if (!monthlyMap[month]) {
        monthlyMap[month] = 0;
      }

      monthlyMap[month] += points;
    });

    const chartData = Object.keys(monthlyMap).map((month) => ({
      month,
      points: monthlyMap[month],
    }));

    return {
      totalTransactions,
      totalAmount,
      totalRewardPoints,
      chartData,
    };
  }, []);

  return (
    <Grid container spacing={3}>

      {/* ===== STAT CARDS ===== */}
      <Grid item xs={12} md={4}>
        <StatCard
          title="Total Transactions"
          value={analytics.totalTransactions}
          icon={<AssessmentIcon color="primary" />}
        />
      </Grid>

      <Grid item xs={12} md={4}>
        <StatCard
          title="Total Amount"
          value={analytics.totalAmount}
        />
      </Grid>

      <Grid item xs={12} md={4}>
        <StatCard
          title="Total Reward Points"
          value={analytics.totalRewardPoints}
        />
      </Grid>

      {/* ===== GRAPH SECTION ===== */}
      <Grid item xs={12}>
        <Card elevation={3} sx={{ p: 3 }}>

          {/* Graph Title With Icon */}
          <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
            <BarChartIcon sx={{ mr: 1 }} />
            <Typography variant="h6">
              Monthly Reward Points
            </Typography>
          </Box>

          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={analytics.chartData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />

              <Bar dataKey="points">
                {analytics.chartData.map((entry, index) => {
                  let color = "#2f80ed";

                  if (entry.month === "Jan") color = "#2f80ed";
                  if (entry.month === "Feb") color = "#f2c94c";
                  if (entry.month === "Mar") color = "#27ae60";

                  return (
                    <Cell
                      key={index}
                      fill={color}
                    />
                  );
                })}
              </Bar>

            </BarChart>
          </ResponsiveContainer>

        </Card>
      </Grid>

    </Grid>
  );
};

export default Dashboard;
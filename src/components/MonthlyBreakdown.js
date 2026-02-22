import React, { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TablePagination,
  Typography,
} from "@mui/material";

import Loader from "./Loader";
import { mockTransactions } from "../data/mockTransactions";
import { prepareRewardsData } from "../utils/rewardHelper";

/* Monthly Breakdown Page */

const MonthlyBreakdown = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  useEffect(() => {
    console.log("Monthly Breakdown mounted");
    debugger;

    setTimeout(() => {
      const prepared = prepareRewardsData(mockTransactions);
      setData(prepared);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) return <Loader />;

  const flatData = data.flatMap((customer) =>
    Object.entries(customer.monthly).map(([month, points]) => ({
      id: customer.id + month,
      name: customer.name,
      month,
      points,
    }))
  );

  return (
    <Box p={3}>
      <Paper elevation={3}>
        <Typography variant="h6" p={2}>
          Monthly Breakdown
        </Typography>

        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Customer</TableCell>
              <TableCell>Month</TableCell>
              <TableCell>Reward Points</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {flatData
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row) => (
                <TableRow key={row.id}>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.month}</TableCell>
                  <TableCell>{row.points}</TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>

        <TablePagination
          component="div"
          count={flatData.length}
          page={page}
          rowsPerPage={rowsPerPage}
          onPageChange={(e, newPage) => setPage(newPage)}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
        />
      </Paper>
    </Box>
  );
};

export default MonthlyBreakdown;
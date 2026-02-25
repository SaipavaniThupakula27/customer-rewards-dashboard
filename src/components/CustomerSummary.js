import React, { useEffect, useState, useMemo } from "react";
import {
  Box,
  Paper,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TablePagination,
} from "@mui/material";
import { mockTransactions } from "../data/mockTransactions";
import { calculateRewardPoints } from "../utils/rewardCalculator";

const DEFAULT_PAGE = 0;
const DEFAULT_ROWS = 5;

const CustomerSummary = () => {
  const [page, setPage] = useState(DEFAULT_PAGE);
  const [rowsPerPage, setRowsPerPage] = useState(DEFAULT_ROWS);
  const [data, setData] = useState([]);

  useEffect(() => {
    // simulate API call
    const timer = setTimeout(() => {
      setData(mockTransactions);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  // ✅ Group data by customer
  const summary = useMemo(() => {
    const result = {};

    data.forEach((txn) => {
      if (!result[txn.customerId]) {
        result[txn.customerId] = {
          customerName: txn.customerName,
          totalAmount: 0,
          totalPoints: 0,
        };
      }

      result[txn.customerId].totalAmount += txn.amount;
      result[txn.customerId].totalPoints += calculateRewardPoints(txn.amount);
    });

    return Object.values(result);
  }, [data]);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        Customer Summary
      </Typography>

      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Customer Name</TableCell>
              <TableCell>Total Amount</TableCell>
              <TableCell>Total Reward Points</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {summary
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row, index) => (
                <TableRow key={index}>
                  <TableCell>{row.customerName}</TableCell>
                  <TableCell>${row.totalAmount}</TableCell>
                  <TableCell>{row.totalPoints}</TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>

        <TablePagination
          component="div"
          count={summary.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>
    </Box>
  );
};

export default CustomerSummary;
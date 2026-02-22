import React from "react";
import { Box, CircularProgress, Typography } from "@mui/material";

/* Reusable Loader Component */
const Loader = ({ message }) => {
  console.log("Loader rendered");
  debugger;

  return (
    <Box display="flex" flexDirection="column" alignItems="center" mt={5}>
      <CircularProgress />
      <Typography mt={2}>{message}</Typography>
    </Box>
  );
};

export default Loader;
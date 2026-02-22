import React from "react";
import { Pagination, Box } from "@mui/material";

/* Pagination Component */
const PaginationControl = ({
  totalRecords,
  recordsPerPage,
  currentPage,
  setCurrentPage,
}) => {
  const totalPages = Math.ceil(totalRecords / recordsPerPage);

  return (
    <Box display="flex" justifyContent="center" p={2}>
      <Pagination
        count={totalPages}
        page={currentPage}
        onChange={(e, value) => setCurrentPage(value)}
        color="primary"
      />
    </Box>
  );
};

export default PaginationControl;
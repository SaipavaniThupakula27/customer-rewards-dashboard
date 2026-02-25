import { Box, CircularProgress } from "@mui/material";
import PropTypes from "prop-types";

const Loader = ({ height = "60vh" }) => {
  return (
    <Box
      sx={{
        height,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <CircularProgress />
    </Box>
  );
};

Loader.propTypes = {
  height: PropTypes.string,
};

export default Loader;
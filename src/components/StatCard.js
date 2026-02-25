import { Card, CardContent, Typography } from "@mui/material";
import PropTypes from "prop-types";

const StatCard = ({ title, value }) => {
  return (
    <Card elevation={3}>
      <CardContent>
        <Typography variant="subtitle2" color="text.secondary">
          {title}
        </Typography>

        <Typography
          variant="h5"
          sx={{ mt: 1, fontWeight: 600 }}
        >
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
};

StatCard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.number,
  ]).isRequired,
};

export default StatCard;
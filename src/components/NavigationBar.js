import React from "react";
import { AppBar, Toolbar, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { APP_TEXT } from "../constants/appConstants";

/* Top Navigation Bar */

const NavigationBar = () => {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          {APP_TEXT.APP_TITLE}
        </Typography>

        <Button color="inherit" component={Link} to="/">
          {APP_TEXT.NAVIGATION.DASHBOARD}
        </Button>

        <Button color="inherit" component={Link} to="/summary">
          {APP_TEXT.NAVIGATION.SUMMARY}
        </Button>

        <Button color="inherit" component={Link} to="/monthly">
          {APP_TEXT.NAVIGATION.MONTHLY}
        </Button>
      </Toolbar>
    </AppBar>
  );
};

export default NavigationBar;
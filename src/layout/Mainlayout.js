import { Box, AppBar, Toolbar, Typography } from "@mui/material";
import CardGiftcardIcon from "@mui/icons-material/CardGiftcard";
import Sidebar from "./Sidebar";

const drawerWidth = 220;

const MainLayout = ({ children }) => {
  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />

      <Box sx={{ flexGrow: 1 }}>
        <AppBar
          position="fixed"
          sx={{
            ml: `${drawerWidth}px`,
            width: `calc(100% - ${drawerWidth}px)`,
          }}
        >
          <Toolbar>

            {/* 👇 ADD ICON + TITLE HERE */}
            <CardGiftcardIcon sx={{ mr: 1 }} />

            <Typography variant="h6">
              Customer Rewards Dashboard
            </Typography>

          </Toolbar>
        </AppBar>

        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: 3,
            mt: 8,
            ml: `${drawerWidth}px`,
            backgroundColor: "#f5f6fa",
            minHeight: "100vh",
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
};

export default MainLayout;
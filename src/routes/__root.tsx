import { Outlet, createRootRoute } from "@tanstack/react-router";
import NavigationDrawer from "@/components/Navigation/NavigationDrawer";
import { Box, ThemeProvider } from "@mui/material";
import { theme } from "@/theme";

export const Route = createRootRoute({
  component: () => (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          display: "flex",
          height: "100%",
          width: "100%",
          backgroundColor: "whitesmoke",
        }}
      >
        <NavigationDrawer />

        <Box sx={{ width: "100%", padding: 2 }}>
          <Outlet />
        </Box>
      </Box>
    </ThemeProvider>
  ),
});

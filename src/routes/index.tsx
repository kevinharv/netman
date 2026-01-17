import { Box, Typography } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: App,
});

function App() {
  return (
    <Box sx={{ height: "100%", width: "100%" }}>
      <Typography>Hello Network Manager!</Typography>
    </Box>
  );
}

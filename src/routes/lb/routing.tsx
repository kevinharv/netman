import RoutingDiagram from "@/components/LoadBalancers/RoutingDiagram";
import { Box, Button, Typography } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/lb/routing")({
  component: LBRouting,
});

function LBRouting() {
  const [activeRegion, setActiveRegion] = useState<string>("east");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  function handleToggleRegion() {
    if (activeRegion == "east") {
      setActiveRegion("west");
    } else {
      setActiveRegion("east");
    }
  }

  return (
    <Box sx={{ height: "100%", width: "100%" }}>
      <Typography variant="h4">Load Balancer Routing Control</Typography>

      <Box sx={{ display: "flex", flexDirection: "row" }}>
        {/* LEFT SIDE */}
        <Box sx={{ width: "50%" }}>
          <Typography variant="h6">{activeRegion}</Typography>

          <Button onClick={handleToggleRegion}>Toggle Region</Button>
        </Box>

        {/* RIGHT SIDE */}
        <Box sx={{ width: "50%" }}>
          <Box sx={{ width: "95%" }}>
            <RoutingDiagram
              eastActive={activeRegion === "east"}
              westActive={activeRegion === "west"}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

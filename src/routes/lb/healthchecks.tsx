import { Box, Typography } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/lb/healthchecks")({
    component: LBRouting
});

function LBRouting() {
    return (
        <Box>
            <Typography variant="h1">
                Load Balancer Healthchecks
            </Typography>
        </Box>
    );
}
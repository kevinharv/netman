import { Box, Typography } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/lb/pools")({
    component: LBPools
});

function LBPools() {
    return (
        <Box>
            <Typography variant="h1">
                Load Balancer Pools
            </Typography>
        </Box>
    );
}
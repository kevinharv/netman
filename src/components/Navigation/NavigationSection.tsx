import React from "react";
import { Box, Typography } from "@mui/material";

export default function NavigationSection({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <Box sx={{ mt: 2 }}>
      <Typography
        variant="subtitle2"
        sx={{
          px: 1,
          py: 0.5,
          color: "text.primary",
          textTransform: "uppercase",
          fontWeight: 700,
          fontSize: 18,
        }}
      >
        {title}
      </Typography>

      <Box>{children}</Box>
    </Box>
  );
}

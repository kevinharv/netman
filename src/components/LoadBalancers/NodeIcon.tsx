import React from "react";
import { Box, Typography } from "@mui/material";

type NodeIconProps = {
  x: number;
  y: number;
  label?: string;
  icon: React.ReactElement;
  size?: number;
  offsetY?: number;
};

export default function NodeIcon({ x, y, label, icon, size = 34, offsetY = -45 }: NodeIconProps) {
  return (
    <Box
      sx={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%, ${offsetY}%)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {React.cloneElement(icon, { sx: { fontSize: size } })}
      {label ? (
        <Typography variant="caption" sx={{ mt: 0.25 }}>
          {label}
        </Typography>
      ) : null}
    </Box>
  );
}

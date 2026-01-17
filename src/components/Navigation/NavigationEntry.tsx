import { Box, Typography } from "@mui/material";
import { Link, useLocation } from "@tanstack/react-router";

export default function NavigationEntry({
  icon,
  name,
  to,
}: {
  icon: any;
  name: string;
  to: string;
}) {
  const isActive = useLocation().pathname.includes(to);
  const activeBg = "rgba(0,0,0,0.12)";

  return (
    <Link to={to} style={{ textDecoration: "none", color: "inherit" }}>
      <Box
        component="div"
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          p: 1,
          cursor: "pointer",
          color: "text.secondary",
          backgroundColor: isActive ? activeBg : "transparent",
          ":hover": {
            backgroundColor: isActive ? activeBg : "rgba(0,0,0,0.08)",
          },
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center" }}>{icon}</Box>
        <Typography variant="body1" sx={{ marginLeft: 1 }}>
          {name}
        </Typography>
      </Box>
    </Link>
  );
}

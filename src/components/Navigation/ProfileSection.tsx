import { Box, Avatar, Typography, IconButton, Button } from "@mui/material";
import { Logout, Brightness4 } from "@mui/icons-material";

export default function ProfileSection() {
  return (
    <Box
      component="footer"
      sx={{
        borderTop: (theme) => `1px solid ${theme.palette.divider}`,
        pt: 1,
        mt: 2,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Box>
          <Typography variant="body2">Kevin</Typography>
          <Typography variant="caption" color="text.secondary">
            Software Engineer
          </Typography>
        </Box>
      </Box>

      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <IconButton
          size="small"
          onClick={() => alert("Changing theme")}
          aria-label="toggle theme"
        >
          <Brightness4 fontSize="small" color={"inherit"} />
        </IconButton>
        <Button
          variant="text"
          startIcon={<Logout />}
          onClick={() => alert("Logging out")}
          sx={{ color: "text.primary" }}
        />
      </Box>
    </Box>
  );
}

import {
  AdsClick,
  AltRoute,
  AssignmentOutlined,
  BuildOutlined,
  CheckCircleOutline,
  DnsOutlined,
  GroupWorkOutlined,
  HealthAndSafetyOutlined,
  History,
  LocationOnOutlined,
} from "@mui/icons-material";
import { Box, Typography } from "@mui/material";
import NavigationEntry from "./NavigationEntry";
import NavigationSection from "./NavigationSection";
import ProfileSection from "./ProfileSection";

export default function NavigationDrawer() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        width: "18%",
        backgroundColor: "lightgray",
        p: 2,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <Typography
          variant="h4"
          width={"100%"}
          align="center"
          sx={{ fontWeight: "bold" }}
        >
          Network Manager
        </Typography>
      </Box>

      <Box sx={{ mt: 2, flex: 1, overflow: "auto" }}>
        <NavigationSection title="Tasks">
          <NavigationEntry
            to="/tasks/approvals"
            icon={<CheckCircleOutline />}
            name="Approvals"
          />
        </NavigationSection>

        <NavigationSection title="Configuration">
          <NavigationEntry
            to="/configuration/plans"
            icon={<AssignmentOutlined />}
            name="Plans"
          />
          <NavigationEntry
            to="/configuration/targets"
            icon={<AdsClick />}
            name="Targets"
          />
          <NavigationEntry
            to="/configuration/executions"
            icon={<History />}
            name="Executions"
          />
        </NavigationSection>

        <NavigationSection title="Load Balancing">
          <NavigationEntry
            to="/lb/pools"
            icon={<GroupWorkOutlined />}
            name="Pools"
          />
          <NavigationEntry
            to="/lb/healthchecks"
            icon={<HealthAndSafetyOutlined />}
            name="Healthchecks"
          />
          <NavigationEntry
            to="/lb/routing"
            icon={<AltRoute />}
            name="Routing"
          />
        </NavigationSection>

        <NavigationSection title="DNS">
          <NavigationEntry
            to="/dns/zones"
            icon={<LocationOnOutlined />}
            name="Zones"
          />
          <NavigationEntry
            to="/dns/records"
            icon={<DnsOutlined />}
            name="Records"
          />
          <NavigationEntry
            to="/dns/utilities"
            icon={<BuildOutlined />}
            name="Utilities"
          />
        </NavigationSection>
      </Box>

      <ProfileSection />
    </Box>
  );
}

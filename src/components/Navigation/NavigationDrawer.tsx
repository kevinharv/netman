import { type ReactElement } from "react";
import {
<<<<<<< HEAD
  Activity,
  Boxes,
  Code2,
  Network,
  ServerCog,
  Wrench,
} from "lucide-react";
=======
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
import { Box, Divider, Typography } from "@mui/material";
>>>>>>> 19e5973 (feat: revert to MUI; start themeing)
import NavigationEntry from "./NavigationEntry";
import NavigationSection from "./NavigationSection";
import ProfileSection from "./ProfileSection";
import { theme } from "@/theme";

const sectionsByRole: Record<RoleMode, Array<{ title: string; entries: Array<{ to: string; icon: ReactElement; name: string }> }>> = {
  Engineer: [
    {
      title: "Platform",
      entries: [
        { to: "/platform/infrastructure", icon: <ServerCog className="h-4 w-4" />, name: "Infrastructure" },
        { to: "/platform/dns", icon: <Network className="h-4 w-4" />, name: "DNS Zones" },
      ],
    },
    {
      title: "Operations",
      entries: [
        { to: "/operations/status", icon: <Activity className="h-4 w-4" />, name: "Status" },
        { to: "/operations/troubleshooting", icon: <Wrench className="h-4 w-4" />, name: "Troubleshooting" },
      ],
    },
    {
      title: "Developer",
      entries: [
        { to: "/developer/self-service", icon: <Code2 className="h-4 w-4" />, name: "Self-service" },
        { to: "/developer/environments", icon: <Boxes className="h-4 w-4" />, name: "Environments" },
      ],
    },
  ],
  Operations: [
    {
      title: "Platform",
      entries: [
        { to: "/platform/infrastructure", icon: <ServerCog className="h-4 w-4" />, name: "Infrastructure" },
      ],
    },
    {
      title: "Operations",
      entries: [
        { to: "/operations/status", icon: <Activity className="h-4 w-4" />, name: "Status" },
        { to: "/operations/troubleshooting", icon: <Wrench className="h-4 w-4" />, name: "Troubleshooting" },
      ],
    },
  ],
  Developer: [
    {
      title: "Developer",
      entries: [
        { to: "/developer/self-service", icon: <Code2 className="h-4 w-4" />, name: "Self-service" },
        { to: "/developer/environments", icon: <Boxes className="h-4 w-4" />, name: "Environments" },
      ],
    },
  ],
};

type ThemeMode = "dark" | "light";
type RoleMode = "Engineer" | "Operations" | "Developer";

interface NavigationDrawerProps {
  role: RoleMode;
  onRoleChange: (role: RoleMode) => void;
  theme: ThemeMode;
  onThemeToggle: () => void;
}

export default function NavigationDrawer({ role, onRoleChange, theme, onThemeToggle }: NavigationDrawerProps) {
  return (
<<<<<<< HEAD
    <aside className="flex h-full w-72 flex-col border-r border-[hsl(var(--border))] bg-[hsl(var(--card))]/95 p-4">
      <div className="space-y-3 px-2 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[hsl(var(--secondary))] text-[hsl(var(--foreground))]">
            <Network className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-medium text-[hsl(var(--foreground))]">Network Manager</p>
            <p className="text-xs text-[hsl(var(--muted-foreground))]">{role} workspace</p>
          </div>
        </div>
=======
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        width: "15%",
        backgroundColor: theme.palette.primary.main,
        p: 2,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <Typography
          variant="h5"
          width={"100%"}
          align="center"
          sx={{ fontWeight: "medium", color: theme.palette.text.primary }}
        >
          Network Manager
        </Typography>
        <Divider />
      </Box>
>>>>>>> 19e5973 (feat: revert to MUI; start themeing)

        <label className="block">
          <span className="mb-1 block text-[11px] font-medium uppercase tracking-[0.2em] text-[hsl(var(--muted-foreground))]">
            Role
          </span>
          <select
            value={role}
            onChange={(event) => onRoleChange(event.target.value as RoleMode)}
            className="w-full rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-2 py-2 text-sm text-[hsl(var(--foreground))] outline-none"
          >
            <option value="Engineer">Engineer</option>
            <option value="Operations">Operations</option>
            <option value="Developer">Developer</option>
          </select>
        </label>
      </div>

      <div className="flex-1 space-y-4 overflow-auto py-2">
        {sectionsByRole[role].map((section) => (
          <NavigationSection key={section.title} title={section.title}>
            {section.entries.map((entry) => (
              <NavigationEntry key={entry.to} to={entry.to} icon={entry.icon} name={entry.name} />
            ))}
          </NavigationSection>
        ))}
      </div>

      <ProfileSection role={role} theme={theme} onThemeToggle={onThemeToggle} />
    </aside>
  );
}

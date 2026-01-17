import { Box, Typography } from "@mui/material";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import { createFileRoute } from "@tanstack/react-router";
import { faker } from "@faker-js/faker";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/dns/records")({
  component: RouteComponent,
});

const columns: GridColDef<any[number]>[] = [
  {
    field: "type",
    headerName: "Record Type",
    type: "string",
    minWidth: 100,
    editable: false,
  },
  {
    field: "entry",
    headerName: "Record Entry",
    type: "string",
    minWidth: 200,
    editable: false,
  },
  {
    field: "destination",
    headerName: "Destination",
    type: "string",
    minWidth: 150,
    editable: false,
  },
  {
    field: "zone",
    headerName: "Zone",
    type: "string",
    minWidth: 250,
    editable: false,
  },
];

function RouteComponent() {
  const [entries, setEntries] = useState<any[]>([]);

  useEffect(() => {
    for (let i = 0; i < 100; i++) {
      setEntries(entries => [{
        id: faker.number.int(),
        type: "A",
        entry: faker.internet.domainWord(),
        destination: faker.internet.ipv4(),
        zone: faker.internet.domainName(),
      }, ...entries]);
    }
  }, []);

  return (
    <Box sx={{ height: "100%", width: "100%" }}>
      <Typography variant="h4">DNS Records</Typography>

      <Box sx={{ display: "flex", flexDirection: "row" }}>
        <Box sx={{ height: "100%", width: "100%" }}>
          <DataGrid
            rows={entries}
            columns={columns}
            initialState={{
              pagination: {
                paginationModel: {
                  pageSize: 10,
                },
              },
            }}
            pageSizeOptions={[10]}
            disableRowSelectionOnClick
          />
        </Box>
      </Box>
    </Box>
  );
}

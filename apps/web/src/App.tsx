import { Alert, Box, Chip, Container, Paper, Stack, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { fetchApiHealth } from "./api";
import type { DependencyHealth } from "./api";
import { useAppStore } from "./store";

function dependencyLabel(value: string | DependencyHealth): string {
  return typeof value === "string" ? value : value.status;
}

export function App() {
  const apiBaseUrl = useAppStore((state) => state.apiBaseUrl);
  const lastHealthCheckAt = useAppStore((state) => state.lastHealthCheckAt);
  const setLastHealthCheckAt = useAppStore((state) => state.setLastHealthCheckAt);

  const healthQuery = useQuery({
    queryKey: ["api-health", apiBaseUrl],
    queryFn: () => fetchApiHealth(apiBaseUrl),
    refetchInterval: 10000,
    retry: 1
  });

  useEffect(() => {
    if (healthQuery.dataUpdatedAt > 0) {
      setLastHealthCheckAt(new Date(healthQuery.dataUpdatedAt).toLocaleTimeString());
    }
  }, [healthQuery.dataUpdatedAt, setLastHealthCheckAt]);

  return (
    <Box component="main" sx={{ minHeight: "100vh", py: { xs: 6, md: 10 } }}>
      <Container maxWidth="md">
        <Stack spacing={4}>
          <Box>
            <Typography component="h1" variant="h3" fontWeight={800} gutterBottom>
              AI Architecture Assistant
            </Typography>
            <Typography variant="h6" color="text.secondary">
              Local-first RAG, multi-agent and evaluation harness playground.
            </Typography>
          </Box>

          <Paper elevation={0} sx={{ border: "1px solid", borderColor: "divider", p: 3 }}>
            <Stack spacing={2}>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                alignItems={{ xs: "flex-start", sm: "center" }}
                justifyContent="space-between"
                spacing={1}
              >
                <Box>
                  <Typography variant="h6" fontWeight={700}>
                    API Health
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {apiBaseUrl}
                  </Typography>
                </Box>
                <Chip
                  label={healthQuery.data?.status ?? (healthQuery.isLoading ? "checking" : "error")}
                  color={healthQuery.data?.status === "ok" ? "success" : "warning"}
                  variant="outlined"
                />
              </Stack>

              {healthQuery.error ? (
                <Alert severity="warning">{(healthQuery.error as Error).message}</Alert>
              ) : null}

              <Stack direction="row" gap={1} flexWrap="wrap">
                {healthQuery.data
                  ? Object.entries(healthQuery.data.dependencies).map(([name, value]) => {
                      const status = dependencyLabel(value);
                      return (
                        <Chip
                          key={name}
                          label={`${name}: ${status}`}
                          color={status === "ok" ? "success" : "warning"}
                          size="small"
                          variant="outlined"
                        />
                      );
                    })
                  : null}
              </Stack>

              {lastHealthCheckAt ? (
                <Typography variant="caption" color="text.secondary">
                  Last check: {lastHealthCheckAt}
                </Typography>
              ) : null}
            </Stack>
          </Paper>
        </Stack>
      </Container>
    </Box>
  );
}

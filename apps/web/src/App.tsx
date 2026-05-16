import {
  Alert,
  Box,
  Button,
  Chip,
  Container,
  Divider,
  List,
  ListItemButton,
  ListItemText,
  Paper,
  Stack,
  TextField,
  Typography
} from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import {
  createProject,
  fetchApiHealth,
  listProjectDocuments,
  listProjects,
  uploadProjectDocument
} from "./api";
import type { DependencyHealth } from "./api";
import { useAppStore } from "./store";

function dependencyLabel(value: string | DependencyHealth): string {
  return typeof value === "string" ? value : value.status;
}

export function App() {
  const queryClient = useQueryClient();
  const apiBaseUrl = useAppStore((state) => state.apiBaseUrl);
  const lastHealthCheckAt = useAppStore((state) => state.lastHealthCheckAt);
  const selectedProjectId = useAppStore((state) => state.selectedProjectId);
  const setLastHealthCheckAt = useAppStore((state) => state.setLastHealthCheckAt);
  const setSelectedProjectId = useAppStore((state) => state.setSelectedProjectId);
  const [projectName, setProjectName] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const healthQuery = useQuery({
    queryKey: ["api-health", apiBaseUrl],
    queryFn: () => fetchApiHealth(apiBaseUrl),
    refetchInterval: 10000,
    retry: 1
  });

  const projectsQuery = useQuery({
    queryKey: ["projects", apiBaseUrl],
    queryFn: () => listProjects(apiBaseUrl),
    retry: 1
  });

  const selectedProject = useMemo(
    () => projectsQuery.data?.find((project) => project.id === selectedProjectId),
    [projectsQuery.data, selectedProjectId]
  );

  const documentsQuery = useQuery({
    queryKey: ["project-documents", apiBaseUrl, selectedProjectId],
    queryFn: () => listProjectDocuments(apiBaseUrl, selectedProjectId ?? ""),
    enabled: Boolean(selectedProjectId),
    retry: 1
  });

  const createProjectMutation = useMutation({
    mutationFn: () =>
      createProject(apiBaseUrl, {
        name: projectName,
        description: projectDescription || undefined
      }),
    onSuccess: async (project) => {
      setProjectName("");
      setProjectDescription("");
      setSelectedProjectId(project.id);
      await queryClient.invalidateQueries({ queryKey: ["projects", apiBaseUrl] });
    }
  });

  const uploadDocumentMutation = useMutation({
    mutationFn: () => {
      if (!selectedProjectId || !selectedFile) {
        throw new Error("Select a project and a file first.");
      }

      return uploadProjectDocument(apiBaseUrl, selectedProjectId, selectedFile);
    },
    onSuccess: async () => {
      setSelectedFile(null);
      await queryClient.invalidateQueries({
        queryKey: ["project-documents", apiBaseUrl, selectedProjectId]
      });
    }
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

          <Paper elevation={0} sx={{ border: "1px solid", borderColor: "divider", p: 3 }}>
            <Stack spacing={3}>
              <Box>
                <Typography variant="h6" fontWeight={700}>
                  Projects
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Create a local project and attach source or documentation files.
                </Typography>
              </Box>

              <Stack spacing={2}>
                <TextField
                  label="Project name"
                  value={projectName}
                  onChange={(event) => setProjectName(event.target.value)}
                  size="small"
                  fullWidth
                />
                <TextField
                  label="Description"
                  value={projectDescription}
                  onChange={(event) => setProjectDescription(event.target.value)}
                  size="small"
                  fullWidth
                  multiline
                  minRows={2}
                />
                <Button
                  variant="contained"
                  onClick={() => createProjectMutation.mutate()}
                  disabled={!projectName.trim() || createProjectMutation.isPending}
                >
                  Create project
                </Button>
                {createProjectMutation.error ? (
                  <Alert severity="warning">{(createProjectMutation.error as Error).message}</Alert>
                ) : null}
              </Stack>

              <Divider />

              <Stack spacing={2}>
                <Typography variant="subtitle2" color="text.secondary">
                  Existing projects
                </Typography>
                {projectsQuery.error ? (
                  <Alert severity="warning">{(projectsQuery.error as Error).message}</Alert>
                ) : null}
                <List dense disablePadding>
                  {projectsQuery.data?.map((project) => (
                    <ListItemButton
                      key={project.id}
                      selected={project.id === selectedProjectId}
                      onClick={() => setSelectedProjectId(project.id)}
                      sx={{ borderRadius: 1 }}
                    >
                      <ListItemText
                        primary={project.name}
                        secondary={project.description ?? "No description"}
                      />
                    </ListItemButton>
                  ))}
                </List>
              </Stack>
            </Stack>
          </Paper>

          {selectedProject ? (
            <Paper elevation={0} sx={{ border: "1px solid", borderColor: "divider", p: 3 }}>
              <Stack spacing={3}>
                <Box>
                  <Typography variant="h6" fontWeight={700}>
                    Documents
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {selectedProject.name}
                  </Typography>
                </Box>

                <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                  <Button variant="outlined" component="label">
                    Select file
                    <input
                      hidden
                      type="file"
                      onChange={(event) => setSelectedFile(event.target.files?.[0] ?? null)}
                    />
                  </Button>
                  <Button
                    variant="contained"
                    onClick={() => uploadDocumentMutation.mutate()}
                    disabled={!selectedFile || uploadDocumentMutation.isPending}
                  >
                    Upload document
                  </Button>
                </Stack>

                {selectedFile ? (
                  <Typography variant="body2" color="text.secondary">
                    Selected: {selectedFile.name}
                  </Typography>
                ) : null}

                {uploadDocumentMutation.error ? (
                  <Alert severity="warning">{(uploadDocumentMutation.error as Error).message}</Alert>
                ) : null}

                <Divider />

                <Stack direction="row" gap={1} flexWrap="wrap">
                  {documentsQuery.data?.map((document) => (
                    <Chip
                      key={document.id}
                      label={`${document.originalName}: ${document.status}`}
                      variant="outlined"
                      color={document.status === "QUEUED" ? "success" : "default"}
                    />
                  ))}
                </Stack>
              </Stack>
            </Paper>
          ) : null}
        </Stack>
      </Container>
    </Box>
  );
}

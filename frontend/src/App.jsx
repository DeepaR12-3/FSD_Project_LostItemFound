import React, { useState, useEffect } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import {
  CssBaseline,
  Container,
  Typography,
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Grid,
  Card,
  CardContent,
  CardActions,
  Chip,
  Paper,
  Fade,
  Zoom,
} from "@mui/material";
import {
  Add,
  Edit,
  Delete,
  Search,
  LocationOn,
  AccessTime,
} from "@mui/icons-material";
import axios from "axios";

const theme = createTheme({
  palette: {
    primary: {
      main: "#3f51b5",
      light: "#757de8",
      dark: "#002984",
    },
    secondary: {
      main: "#f50057",
      light: "#ff4081",
      dark: "#c51162",
    },
    background: {
      default: "#ffffff",
      paper: "#f8f9ff",
    },
    success: {
      main: "#4caf50",
    },
    warning: {
      main: "#ff9800",
    },
    error: {
      main: "#f44336",
    },
  },
  typography: {
    h3: {
      fontWeight: 700,
      background: "linear-gradient(45deg, #3f51b5 30%, #f50057 90%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },
    h6: {
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
          borderRadius: 16,
          transition: "all 0.3s ease-in-out",
          "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: "0 12px 40px rgba(0,0,0,0.15)",
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 25,
          textTransform: "none",
          fontWeight: 600,
          boxShadow: "0 4px 14px rgba(0,0,0,0.15)",
          transition: "all 0.2s ease-in-out",
          "&:hover": {
            transform: "translateY(-2px)",
            boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
          },
        },
        contained: {
          background: "linear-gradient(45deg, #3f51b5 30%, #f50057 90%)",
          "&:hover": {
            background: "linear-gradient(45deg, #303f9f 30%, #c51162 90%)",
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 600,
        },
      },
    },
  },
});

function App() {
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    location: "",
    status: "Lost",
  });

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/items");
      setItems(response.data);
    } catch (error) {
      console.error("Error fetching items:", error);
    }
  };

  const handleOpen = (item = null) => {
    setEditingItem(item);
    setFormData(
      item
        ? { ...item }
        : { name: "", description: "", location: "", status: "Lost" },
    );
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingItem(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingItem) {
        await axios.put(
          `http://localhost:5000/api/items/${editingItem.id}`,
          formData,
        );
      } else {
        await axios.post("http://localhost:5000/api/items", formData);
      }
      fetchItems();
      handleClose();
    } catch (error) {
      console.error("Error saving item:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/items/${id}`);
      fetchItems();
    } catch (error) {
      console.error("Error deleting item:", error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Lost":
        return "error";
      case "Found":
        return "warning";
      case "Returned":
        return "success";
      default:
        return "default";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Lost":
        return <Search />;
      case "Found":
        return <LocationOn />;
      case "Returned":
        return <AccessTime />;
      default:
        return null;
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: "100vh",
          background: "#ffffff",
          py: 4,
        }}
      >
        <Container maxWidth="lg">
          <Fade in={true} timeout={1000}>
            <Box sx={{ textAlign: "center", mb: 6 }}>
              <Typography variant="h3" component="h1" gutterBottom>
                Lost & Found Item Tracker
              </Typography>
              <Typography variant="h6" color="white" sx={{ opacity: 0.9 }}>
                College Campus Lost & Found System
              </Typography>
            </Box>
          </Fade>

          <Zoom in={true} timeout={800}>
            <Box sx={{ display: "flex", justifyContent: "center", mb: 6 }}>
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={() => handleOpen()}
                size="large"
                sx={{
                  px: 4,
                  py: 1.5,
                  fontSize: "1.1rem",
                }}
              >
                Add New Item
              </Button>
            </Box>
          </Zoom>

          <Grid container spacing={4}>
            {items.map((item, index) => (
              <Grid item xs={12} sm={6} md={4} key={item.id}>
                <Zoom in={true} timeout={500 + index * 100}>
                  <Card
                    sx={{
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      background: "#fbebeb",
                      border: "2px solid #000000",
                    }}
                  >
                    <CardContent sx={{ flexGrow: 1, p: 3 }}>
                      <Typography
                        variant="h5"
                        component="div"
                        gutterBottom
                        sx={{ fontWeight: 600 }}
                      >
                        {item.name}
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mb: 2, lineHeight: 1.6 }}
                      >
                        {item.description}
                      </Typography>
                      <Box
                        sx={{ display: "flex", alignItems: "center", mb: 1 }}
                      >
                        <LocationOn sx={{ mr: 1, color: "primary.main" }} />
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {item.location}
                        </Typography>
                      </Box>
                      <Box
                        sx={{ display: "flex", alignItems: "center", mb: 2 }}
                      >
                        <AccessTime sx={{ mr: 1, color: "primary.main" }} />
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {new Date(item.date).toLocaleDateString()}
                        </Typography>
                      </Box>
                      <Chip
                        icon={getStatusIcon(item.status)}
                        label={item.status}
                        color={getStatusColor(item.status)}
                        size="small"
                        sx={{ fontWeight: 600 }}
                      />
                    </CardContent>
                    <CardActions sx={{ p: 3, pt: 0 }}>
                      <Button
                        size="small"
                        startIcon={<Edit />}
                        onClick={() => handleOpen(item)}
                        sx={{ mr: 1 }}
                      >
                        Edit
                      </Button>
                      <Button
                        size="small"
                        color="error"
                        startIcon={<Delete />}
                        onClick={() => handleDelete(item.id)}
                      >
                        Delete
                      </Button>
                    </CardActions>
                  </Card>
                </Zoom>
              </Grid>
            ))}
          </Grid>

          <Dialog
            open={open}
            onClose={handleClose}
            maxWidth="sm"
            fullWidth
            BackdropProps={{
              style: {
                backgroundColor: "rgba(0, 0, 0, 0.25)",
              },
            }}
            PaperProps={{
              sx: {
                borderRadius: 3,
                boxShadow: "0 24px 48px rgba(0,0,0,0.15)",
                background: "#fbebeb",
                border: "3px solid #000000",
              },
            }}
          >
            <DialogTitle sx={{ pb: 1 }}>
              <Typography variant="h5" component="div" sx={{ fontWeight: 600 }}>
                {editingItem ? "Edit Item" : "Add New Item"}
              </Typography>
            </DialogTitle>
            <form onSubmit={handleSubmit}>
              <DialogContent sx={{ pt: 1 }}>
                <TextField
                  autoFocus
                  margin="dense"
                  label="Item Name"
                  fullWidth
                  variant="outlined"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                  sx={{ mb: 2 }}
                />
                <TextField
                  margin="dense"
                  label="Description"
                  fullWidth
                  multiline
                  rows={3}
                  variant="outlined"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  required
                  sx={{ mb: 2 }}
                />
                <TextField
                  margin="dense"
                  label="Location"
                  fullWidth
                  variant="outlined"
                  value={formData.location}
                  onChange={(e) =>
                    setFormData({ ...formData, location: e.target.value })
                  }
                  required
                  sx={{ mb: 2 }}
                />
                <FormControl fullWidth margin="dense">
                  <InputLabel>Status</InputLabel>
                  <Select
                    value={formData.status}
                    label="Status"
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value })
                    }
                  >
                    <MenuItem value="Lost">Lost</MenuItem>
                    <MenuItem value="Found">Found</MenuItem>
                    <MenuItem value="Returned">Returned</MenuItem>
                  </Select>
                </FormControl>
              </DialogContent>
              <DialogActions sx={{ p: 3 }}>
                <Button onClick={handleClose} sx={{ mr: 1 }}>
                  Cancel
                </Button>
                <Button type="submit" variant="contained" sx={{ px: 3 }}>
                  {editingItem ? "Update" : "Add"}
                </Button>
              </DialogActions>
            </form>
          </Dialog>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;

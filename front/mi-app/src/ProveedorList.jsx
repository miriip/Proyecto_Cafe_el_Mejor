import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Box, Button, IconButton, Paper, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow,
  TextField, Tooltip, Snackbar, Alert
} from "@mui/material";
import { Edit, Delete, PersonAdd, Search } from "@mui/icons-material";
import { colors } from "./Inicio";
import ProveedorForm from "./ProveedorForm";
import { AUTH_URL } from "./axios.js";

const ProveedorList = () => {
  const [proveedores, setProveedores] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [proveedorSeleccionado, setProveedorSeleccionado] = useState(null);

  // Estados para Snackbar
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState("success"); // success, error, info, warning

  const fetchProveedores = async () => {
    try {
      const response = await axios.get(`${AUTH_URL}/Proveedor/Listar`);
      if (response.data.resultado && response.data.proveedores) {
        const adaptados = response.data.proveedores.map(p => ({
          id: p.idProveedor,
          nombre: p.nombre || "Sin nombre",
          cuilt: p.cuit,
          direccion: p.direccion,
          correo: p.correo,
          localidad: p.localidad
        }));
        setProveedores(adaptados);
      } else {
        setProveedores([]);
      }
    } catch (error) {
      console.error("Error al cargar proveedores:", error);
    }
  };

  useEffect(() => {
    fetchProveedores();
  }, []);

  const filtered = proveedores.filter((p) =>
    p.nombre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.cuilt?.toString().toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.localidad?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const abrirNuevoProveedor = () => {
    setProveedorSeleccionado(null);
    setFormOpen(true);
  };

  const abrirEditarProveedor = (proveedor) => {
    setProveedorSeleccionado(proveedor);
    setFormOpen(true);
  };

  const cerrarForm = () => {
    setFormOpen(false);
  };

  const handleProveedorGuardado = () => {
    cerrarForm();
    fetchProveedores();
  };

  const eliminarProveedor = async (id) => {
    if (!window.confirm("¿Estás seguro de eliminar este proveedor?")) return;

    try {
      const response = await axios.delete(`${AUTH_URL}/Proveedor/Eliminar/${id}`);
      if (response.data.resultado) {
        setSnackbarMessage("Proveedor eliminado con éxito");
        setSnackbarSeverity("success");
        setSnackbarOpen(true);
        fetchProveedores();
      } else {
        setSnackbarMessage("Error al eliminar: " + response.data.msg);
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
      }
    } catch (error) {
      console.error("Error al eliminar proveedor:", error);
      setSnackbarMessage("Error al eliminar proveedor");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  };

  const handleSnackbarClose = (event, reason) => {
    if (reason === "clickaway") return;
    setSnackbarOpen(false);
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Button
          variant="contained"
          startIcon={<PersonAdd />}
          onClick={abrirNuevoProveedor}
          sx={{ bgcolor: colors.navbar }}
        >
          Nuevo Proveedor
        </Button>
        <TextField
          size="small"
          placeholder="Buscar..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{ startAdornment: <Search sx={{ mr: 1 }} /> }}
        />
      </Box>

      <Paper>
        <TableContainer>
          <Table>
            <TableHead sx={{ bgcolor: colors.navbar }}>
              <TableRow>
                <TableCell sx={{ fontWeight: "bold", bgcolor: colors.button, color: "white" }}>Nombre</TableCell>
                <TableCell sx={{ fontWeight: "bold", bgcolor: colors.button, color: "white" }}>CUIT</TableCell>
                <TableCell sx={{ fontWeight: "bold", bgcolor: colors.button, color: "white" }}>Dirección</TableCell>
                <TableCell sx={{ fontWeight: "bold", bgcolor: colors.button, color: "white" }}>Correo</TableCell>
                <TableCell sx={{ fontWeight: "bold", bgcolor: colors.button, color: "white" }}>Localidad</TableCell>
                <TableCell sx={{ fontWeight: "bold", bgcolor: colors.button, color: "white" }}>Editar</TableCell>
                <TableCell sx={{ fontWeight: "bold", bgcolor: colors.button, color: "white" }}>Eliminar</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.length > 0 ? (
                filtered.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell>{p.nombre}</TableCell>
                    <TableCell>{p.cuilt}</TableCell>
                    <TableCell>{p.direccion}</TableCell>
                    <TableCell>{p.correo}</TableCell>
                    <TableCell>{p.localidad}</TableCell>
                    <TableCell>
                      <Tooltip title="Editar">
                        <IconButton color="primary" onClick={() => abrirEditarProveedor(p)}>
                          <Edit />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                    <TableCell>
                      <Tooltip title="Eliminar">
                        <IconButton color="error" onClick={() => eliminarProveedor(p.id)}>
                          <Delete />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} align="center">
                    No se encontraron proveedores
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <ProveedorForm
        open={formOpen}
        onClose={cerrarForm}
        proveedor={proveedorSeleccionado}
        onProveedorGuardado={handleProveedorGuardado}
        proveedores={proveedores} 
        setSnackbarOpen={setSnackbarOpen}
        setSnackbarMessage={setSnackbarMessage}
        setSnackbarSeverity={setSnackbarSeverity}
      />

      {/* Snackbar para mostrar mensajes */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity={snackbarSeverity}
          sx={{ width: "100%" }}
          variant="filled"
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ProveedorList;

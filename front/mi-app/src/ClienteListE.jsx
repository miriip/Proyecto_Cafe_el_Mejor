"use client"

import { useState } from "react"
import {Box,Button,Paper,Table,TableBody,TableCell,TableContainer,TableHead,TableRow,TextField,Typography,Tooltip,IconButton} from "@mui/material"
import { PersonAdd, Search } from "@mui/icons-material"
import { Edit, Delete } from "@mui/icons-material"
import { colors, openClientForm } from "./Inicio" // Necesito esto para abrir y cerrar el agregar cliente
import { Snackbar, Alert } from "@mui/material"
import axios from "axios"
import {AUTH_URL} from "./axios.js";

const ClientListE = ({ clientes, setClientes, cargarClientes, onEditarCliente }) => {
const [searchTerm, setSearchTerm] = useState("")
const [snackbarOpen, setSnackbarOpen] = useState(false)
const [snackbarMessage, setSnackbarMessage] = useState("")
const [snackbarSeverity, setSnackbarSeverity] = useState("success") // o "error"

const handleEliminar = async (dni) => {
  console.log(dni);
  const confirmar = window.confirm("¿Estás seguro de que deseas eliminar este cliente?")
  if (!confirmar) return

  try {
    console.log("Eliminando cliente con id:", )
    await axios.delete(`${AUTH_URL}/Cliente/${dni}`)

    await cargarClientes()
    setClientes((prev) => prev.filter((c) => c.dni !== dni))

    setSnackbarMessage("Cliente eliminado correctamente")
    setSnackbarSeverity("success")
    setSnackbarOpen(true)
  } catch (error) {
    console.error("Error al eliminar cliente:", error)
    setSnackbarMessage("Ocurrió un error inesperado")
    setSnackbarSeverity("error")
    setSnackbarOpen(true)
  }
}

  

  // Buscar por dni, nombre o mail
const filteredClients = clientes.filter((client) =>
  `${String(client.nombre ?? "")} ${String(client.apellido ?? "")}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
  String(client.correo ?? "").toLowerCase().includes(searchTerm.toLowerCase()) ||
  String(client.dni ?? "").toLowerCase().includes(searchTerm.toLowerCase())
)



  return (
    // Caja inicial de todo el contenido
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      
      {/* Caja de Botón para agregar cliente */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        {/* Aca pongo el botton de abrir y lo importo porque sino no lo voy a poder cerrar */}
        <Button variant="contained" onClick={openClientForm} startIcon={<PersonAdd />} sx={{ bgcolor: colors.navbar }}> 
          Nuevo Cliente
        </Button>
      </Box>
      
      {/* Caja para el buscador de Cliente */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <TextField
          placeholder="Buscar cliente..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          sx={{
            flexGrow: 1,
            "& .MuiOutlinedInput-root": {
              "& fieldset": {
                borderColor: "#C19A6B", 
              },
              "&.Mui-focused fieldset": {
                borderColor: "#6F4E37", 
              },
            },
          }}
          InputProps={{
            startAdornment: <Search sx={{ color: "action.active", mr: 1 }} />,
          }}
          variant="outlined"
          size="small"
        />
      </Box>

      {/* Paper funciona como una especie de caja para las filas y columnas */}
      <Paper sx={{ width: "100%", overflow: "hidden" }}>
        <TableContainer sx={{ maxHeight: 440 }}> {/* Si sobrepasa los clientes agregados da la opción de scrollear */}
          <Table> {/* Crea la tabla */}
            <TableHead> {/* Es la parte más oscura de la tabla, la parte de arriba */}
              <TableRow> {/* Con esto voy agregando los nombres en la parte de arriba de la tabla */}
                <TableCell sx={{ fontWeight: "bold", bgcolor: colors.button, color: "white" }}>Nombre</TableCell>
                <TableCell sx={{ fontWeight: "bold", bgcolor: colors.button, color: "white" }}>DNI</TableCell>
                <TableCell sx={{ fontWeight: "bold", bgcolor: colors.button, color: "white" }}>Email</TableCell>
                <TableCell sx={{ fontWeight: "bold", bgcolor: colors.button, color: "white" }}>Teléfono</TableCell>
                <TableCell sx={{ fontWeight: "bold", bgcolor: colors.button, color: "white" }}>Localidad</TableCell>
                <TableCell sx={{ fontWeight: "bold", bgcolor: colors.button, color: "white" }}>Dirección</TableCell>
                <TableCell sx={{ fontWeight: "bold", bgcolor: colors.button, color: "white" }}>Modificar</TableCell>
                <TableCell sx={{ fontWeight: "bold", bgcolor: colors.button, color: "white" }}>Eliminar</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredClients.length > 0 ? (
                filteredClients.map((client) => (
                  <TableRow key={client.dni} hover>
                  <TableCell>{`${client.nombre} ${client.apellido}`}</TableCell>
                  <TableCell>{client.dni ?? "-"}</TableCell> {/* Solo si tenés dni */}
                  <TableCell>{client.correo}</TableCell>
                  <TableCell>{client.telefono}</TableCell>
                  <TableCell>{client.localidad}</TableCell>
                  <TableCell>{client.direccion}</TableCell>

                    {/* Botón editar */}
                    <TableCell align="center">
                      <Tooltip title="Editar">
                        <IconButton
                            aria-label="Editar cliente"
                            color="primary"
                            onClick={() => onEditarCliente(client)} // llamada 
                          >
                            <Edit />
                          </IconButton>
                      </Tooltip>
                    </TableCell>

                    {/* Botón eliminar */}
                    <TableCell align="center">
                      <Tooltip title="Eliminar">
                        <IconButton
                          aria-label="Eliminar cliente"
                          color="error"
                          onClick={() => handleEliminar(client.dni)}
                        >
                          <Delete />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 3 }}>
                    <Typography variant="body1" color="#000000">
                      {searchTerm ? "No se encontraron clientes con esa búsqueda" : "No hay clientes registrados"}
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSnackbarOpen(false)}
          severity={snackbarSeverity}
          sx={{ width: "100%" }}
          variant="filled"
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Box>
  )
}

export default ClientListE;

import React, { useState } from "react"
import {
  Box,
  Button,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  Tooltip
} from "@mui/material"
import { Visibility, VisibilityOff, PersonAdd, Search, Edit, Delete } from "@mui/icons-material"
import { colors} from "./Inicio"
import axios from "axios"
import { AUTH_URL } from "./axios.js"

const UsuarioList = ({ usuarios, onEditarUsuario,setUsuarios, cargarUsuarios, openUserForm }) => {
  const [searchTerm, setSearchTerm] = useState("")
  const [visiblePasswords, setVisiblePasswords] = useState({}) // id => true/false
    const [snackbarMessage, setSnackbarMessage] = useState("")
const [snackbarSeverity, setSnackbarSeverity] = useState("success") 
const [snackbarOpen, setSnackbarOpen] = useState(false)

  const togglePasswordVisibility = (id) => {
    setVisiblePasswords((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const filteredUsers = usuarios.filter((u) =>
    u.nombreUsuario?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.rol?.toLowerCase().includes(searchTerm.toLowerCase())
  )



  const handleEliminar = async (dni) => {
  console.log(dni);
  const confirmar = window.confirm("¿Estás seguro de que deseas eliminar este usuario?")
  if (!confirmar) return

  try {
    console.log("Eliminando usuario con id:", )
    await axios.delete(`${AUTH_URL}/Usuario/Eliminar/${dni}`)

    await cargarUsuarios()
    setUsuarios((prev) => prev.filter((c) => c.dni !== dni))

    setSnackbarMessage("Usuario eliminado correctamente")
    setSnackbarSeverity("success")
    setSnackbarOpen(true)
  } catch (error) {
    console.error("Error al eliminar Usuario:", error)
    setSnackbarMessage("Ocurrió un error inesperado")
    setSnackbarSeverity("error")
    setSnackbarOpen(true)
  }
}

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      {/* Botón Agregar Usuario */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Button variant="contained" onClick={openUserForm} startIcon={<PersonAdd />} sx={{ bgcolor: colors.navbar }}>
          Nuevo Usuario
        </Button>
      </Box>

      {/* Buscador */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <TextField
          placeholder="Buscar usuario..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          variant="outlined"
          size="small"
          InputProps={{
            startAdornment: <Search sx={{ color: "action.active", mr: 1 }} />,
          }}
          sx={{ flexGrow: 1 }}
        />
      </Box>

      {/* Tabla */}
      <Paper sx={{ width: "100%", overflow: "hidden"}}>
        <TableContainer sx={{ maxHeight: 440}}>
          <Table>
            <TableHead sx={{bgcolor: colors.navbar}}>
              <TableRow>
                <TableCell sx={{ fontWeight: "bold", bgcolor: colors.button, color: "white" }}>Nombre de Usuario</TableCell>
                <TableCell sx={{ fontWeight: "bold", bgcolor: colors.button, color: "white" }}>Contraseña</TableCell>
                <TableCell sx={{ fontWeight: "bold", bgcolor: colors.button, color: "white" }}>Rol</TableCell>
                <TableCell sx={{ fontWeight: "bold", bgcolor: colors.button, color: "white" }}>DNI</TableCell>
                <TableCell sx={{ fontWeight: "bold", bgcolor: colors.button, color: "white" }}>Editar</TableCell>
                <TableCell sx={{ fontWeight: "bold", bgcolor: colors.button, color: "white" }}>Eliminar</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((usuario) => (
                  <TableRow key={usuario.idUsuario} hover>
                    <TableCell>{usuario.nombreUsuario}</TableCell>
                    <TableCell>
                      <Box sx={{ display: "flex", alignItems: "center" }}>
                        <span style={{ marginRight: 8 }}>
                          {visiblePasswords[usuario.id]
                            ? usuario.clave
                            : "●●●●●●"}
                        </span>
                        <IconButton size="small" onClick={() => togglePasswordVisibility(usuario.id)}>
                          {visiblePasswords[usuario.id] ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </Box>
                    </TableCell>
                    <TableCell>{usuario.rol}</TableCell>
                    <TableCell>{usuario.dni}</TableCell>
                    <TableCell>
                      <Tooltip title="Editar">
                        <IconButton color="primary" onClick={() => onEditarUsuario(usuario)}>
                          <Edit />
                        </IconButton>
                      </Tooltip>
                    </TableCell>


                    <TableCell>
                      <Tooltip title="Eliminar">
                        <IconButton aria-label="Eliminar usuario"
                          color="error"
                          onClick={() => handleEliminar(usuario.dni)}>
                          <Delete />
                        </IconButton>
                      </Tooltip>
                    </TableCell>


                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
                    <Typography variant="body1" color="#000000">
                      {searchTerm ? "No se encontraron usuarios con esa búsqueda" : "No hay usuarios registrados"}
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  )
}

export default UsuarioList
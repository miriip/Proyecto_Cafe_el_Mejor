"use client"

import React, { useState, useEffect } from "react"
import axios from "axios"
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  MenuItem,
  IconButton,
  InputAdornment,
  Backdrop
} from "@mui/material"
import { Visibility, VisibilityOff, Save, Close } from "@mui/icons-material"
import { colors } from "./Inicio"
import { AUTH_URL } from "./axios.js"
import { Snackbar, Alert } from "@mui/material";

const roles = ["Administrador", "Empleado"]

const UsuarioForm = ({ open, onClose, onGuardar, usuarioEditando }) => {
  const [nombreUsuario, setNombreUsuario] = useState("")
  const [contraseña, setContraseña] = useState("")
  const [dni, setDni] = useState("")
  const [rol, setRol] = useState("")
  const [mostrarContraseña, setMostrarContraseña] = useState(false)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState("")

  const [snackbarOpen, setSnackbarOpen] = useState(false)
  const [snackbarMessage, setSnackbarMessage] = useState("")
  const [snackbarSeverity, setSnackbarSeverity] = useState("error") // "success", "error", "info", etc.


  useEffect(() => {
    if (usuarioEditando) {
      setNombreUsuario(usuarioEditando.nombreUsuario || "")
      setContraseña(usuarioEditando.contraseña || "")
      setRol(usuarioEditando.rol || "")
      setDni(usuarioEditando.dni ? String(usuarioEditando.dni) : "")
    } else {
      setNombreUsuario("")
      setContraseña("")
      setRol("")
      setDni("")
    }
    setErrors({})
    setApiError("")
  }, [usuarioEditando, open])

  const validateForm = () => {
    const newErrors = {}
    let valid = true

    if (!nombreUsuario.trim()) {
      newErrors.nombreUsuario = "El nombre de usuario es obligatorio"
      valid = false
    }

    if (!contraseña.trim()) {
      newErrors.contraseña = "La contraseña es obligatoria"
      valid = false
    } else if (contraseña.length < 4) {
      newErrors.contraseña = "La contraseña debe tener al menos 4 caracteres"
      valid = false
    }

    if (!rol) {
      newErrors.rol = "Debe seleccionar un rol"
      valid = false
    }

    if (!dni.trim() || isNaN(Number(dni))) {
      newErrors.dni = "El DNI debe ser un número válido"
      valid = false
    }

    setErrors(newErrors)
    return valid
  }

  const handleGuardar = async () => {
    if (!validateForm()) return

    setLoading(true)
    setApiError("")

    const usuarioPayload = {
      nombreUsuario,
      clave: contraseña,
      dni: Number(dni),
      rol
    }

    try {
      let response

      if (usuarioEditando) {
        // PUT /api/Usuario/{dni}
        response = await axios.put(`${AUTH_URL}/Usuario/${usuarioPayload.dni}`, usuarioPayload)
        setSnackbarMessage(response.data);
        setSnackbarSeverity("success")
        setSnackbarOpen(true)
      } else {
        // POST /api/Usuario/Register
        response = await axios.post(`${AUTH_URL}/Usuario/Register`, usuarioPayload)
        setSnackbarMessage(response.data.mensaje);
        setSnackbarSeverity("success")
        setSnackbarOpen(true)
      }

      if (onGuardar) onGuardar(response.data)
      onClose()
    } catch (error) {
        const mensajeError = error.response.data.mensaje;
        setSnackbarMessage(mensajeError)
        setSnackbarSeverity("error")
        setSnackbarOpen(true)
      }finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Backdrop sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }} open={open || loading} />
      <Dialog
        open={open}
        onClose={onClose}
        fullWidth
        maxWidth="sm"
        PaperProps={{
          sx: {
            borderTop: `4px solid ${colors.button}`,
            backgroundColor: colors.paper,
          },
        }}
      >
        <DialogTitle sx={{ bgcolor: colors.navbar, color: colors.navbarText }}>
          {usuarioEditando ? "Editar Usuario" : "Agregar Nuevo Usuario"}
        </DialogTitle>
        <DialogContent dividers sx={{ bgcolor: colors.background }}>
          <TextField
            label="Nombre de Usuario"
            value={nombreUsuario}
            onChange={(e) => setNombreUsuario(e.target.value)}
            fullWidth
            required
            error={!!errors.nombreUsuario}
            helperText={errors.nombreUsuario}
            sx={{ my: 1 }}
            InputLabelProps={{ style: { color: colors.text } }}
          />
          <TextField
            label="DNI"
            value={dni}
            onChange={(e) => setDni(e.target.value)}
            fullWidth
            required
            error={!!errors.dni}
            helperText={errors.dni}
            sx={{ my: 1 }}
            InputLabelProps={{ style: { color: colors.text } }}
          />
          <TextField
            label="Contraseña"
            type={mostrarContraseña ? "text" : "password"}
            value={contraseña}
            onChange={(e) => setContraseña(e.target.value)}
            fullWidth
            required
            error={!!errors.contraseña}
            helperText={errors.contraseña}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setMostrarContraseña(!mostrarContraseña)} edge="end">
                    {mostrarContraseña ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              )
            }}
            sx={{ my: 1 }}
            InputLabelProps={{ style: { color: colors.text } }}
          />
          <TextField
            select
            label="Rol"
            value={rol}
            onChange={(e) => setRol(e.target.value)}
            fullWidth
            required
            error={!!errors.rol}
            helperText={errors.rol}
            sx={{ my: 1 }}
            InputLabelProps={{ style: { color: colors.text } }}
          >
            {roles.map((r) => (
              <MenuItem key={r} value={r}>
                {r}
              </MenuItem>
            ))}
          </TextField>
          {apiError && <p style={{ color: "red", marginTop: 10 }}>{apiError}</p>}
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2, bgcolor: colors.selected }}>
          <Button onClick={onClose} startIcon={<Close />} sx={{ color: colors.accent }} disabled={loading}>
            Cancelar
          </Button>
          <Button
            onClick={handleGuardar}
            variant="contained"
            startIcon={<Save />}
            sx={{
              bgcolor: colors.button,
              "&:hover": {
                bgcolor: colors.buttonHover,
              },
            }}
            disabled={loading}
          >
            Guardar
          </Button>
        </DialogActions>
      </Dialog>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSnackbarOpen(false)}
          severity={snackbarSeverity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          <span style={{ whiteSpace: "pre-line" }}>{snackbarMessage}</span>
        </Alert>
      </Snackbar>
    </>

  )
  
}

export default UsuarioForm
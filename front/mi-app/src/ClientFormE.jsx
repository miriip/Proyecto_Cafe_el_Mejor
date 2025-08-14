"use client"

import { useState, useEffect } from "react"
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Backdrop,
} from "@mui/material"
import { Save, Close } from "@mui/icons-material"
import { colors } from "./Inicio"
import axios from 'axios';
import {AUTH_URL} from "./axios.js";


const ClientFormE = ({cliente, onClienteAgregado, open, onClose, setSnackbarOpen, setSnackbarMessage, setSnackbarSeverity}) => {

  const [formData, setFormData] = useState({
  name: "",
  lastName: "",  
  locality: "",
  address: "",
  email: "",
  phone: "",
  dni: "",
})


  const [errors, setErrors] = useState({
  name: "",
  lastName: "",  
  email: "",
  phone: "",
  dni: "",
})



  // Resetear el formulario cuando se cierra
useEffect(() => {
  if (cliente) {
    setFormData({
      name: String(cliente.nombre || ""),
      lastName: String(cliente.apellido || ""),
      dni: String(cliente.dni || ""),
      email: String(cliente.correo || ""),
      phone: String(cliente.telefono || ""),
      locality: String(cliente.localidad || ""),
      address: String(cliente.direccion || ""),
    })
  } else {
    setFormData({
      name: "",
      lastName: "",
      dni: "",
      email: "",
      phone: "",
      address: "",
    })
  }
}, [cliente])



  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value,
    })

    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      })
    }
  }

  const validateForm = () => {
    let isValid = true
    const newErrors = { ...errors }

    if (!formData.name.trim()) {
      newErrors.name = "El nombre es requerido"
      isValid = false
    }
    if (!formData.lastName.trim()) {
        newErrors.lastName = "El apellido es requerido"
        isValid = false
      }


    if (!formData.email.trim()) {
      newErrors.email = "El email es requerido"
      isValid = false
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email inválido"
      isValid = false
    }

if (!String(formData.phone).trim()) {
      newErrors.phone = "El teléfono es requerido"
      isValid = false
    }

    if (!/^\d{8}$/.test(formData.dni)) {
newErrors.dni = "El DNI debe tener exactamente 8 números.";
}

    setErrors(newErrors)
    return isValid
  }

const handleGuardar = async () => {
  if (!validateForm()) return;

  const clienteId = cliente?.clienteId ?? cliente?.clienteId;

  const nuevoCliente = {
    nombre: formData.name,
    apellido: formData.lastName,
    localidad: formData.locality,
    direccion: formData.address,
    correo: formData.email,
    telefono: formData.phone,
    dni: formData.dni,
  };

  try {
    let response;

    if (cliente && cliente.dni) {
      // PUT para actualizar
      response = await axios.put(
        `${AUTH_URL}/Cliente/${cliente.dni}`,
        nuevoCliente
      );
      setSnackbarMessage("Cliente actualizado con éxito");
      setSnackbarSeverity("success");
    } else {
      // POST para crear
      response = await axios.post(
        `${AUTH_URL}/Cliente`,
        nuevoCliente
      );
      setSnackbarMessage("Cliente creado con éxito");
      setSnackbarSeverity("success");
    }

    // Axios maneja status 204 sin body correctamente
    setSnackbarOpen(true); 
    onClienteAgregado(response.data || null);
    onClose();
  } catch (error) {
    if (error.response) {
      console.error("Error del servidor:", error.response.data);
    } else {
      console.error("Error de red o desconocido:", error.message);
    }
  }
};




  return (
    <>
      <Backdrop sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }} open={open} />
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
          {cliente?.id ? "Editar Cliente" : "Agregar Nuevo Cliente"}
        </DialogTitle>
        <DialogContent dividers sx={{ bgcolor: colors.background }}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, p: 1 }}>
            <TextField
              label="Nombre"
              name="name"
              value={formData.name}
              onChange={handleChange}
              fullWidth
              error={!!errors.name}
              helperText={errors.name}
              required
              InputLabelProps={{ style: { color: colors.text } }}
            />
            <TextField
              label="Apellido"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              fullWidth
              error={!!errors.lastName}
              helperText={errors.lastName}
              required
              InputLabelProps={{ style: { color: colors.text } }}
            />

            <TextField
              label="Localidad"
              name="locality"
              value={formData.locality}
              onChange={handleChange}
              fullWidth
              InputLabelProps={{ style: { color: colors.text } }}
            />
             <TextField
              label="Direccion"
              name="address"
              value={formData.address}
              onChange={handleChange}
              fullWidth
              InputLabelProps={{ style: { color: colors.text } }}
            />
            <TextField
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              fullWidth
              error={!!errors.email}
              helperText={errors.email}
              required
              InputLabelProps={{ style: { color: colors.text } }}
            />
            <TextField
              label="Teléfono"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              fullWidth
              error={!!errors.phone}
              helperText={errors.phone}
              required
              InputLabelProps={{ style: { color: colors.text } }}
            />
            <TextField
  label="DNI"
  name="dni"
  value={formData.dni}
  onChange={handleChange}
  fullWidth
  error={!!errors.dni}
  helperText={errors.dni}
  required
  disabled={!!cliente} // 🔐 Desactiva si estamos editando
  InputLabelProps={{ style: { color: colors.text } }}
/>
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2, bgcolor: colors.selected }}>
          <Button
            onClick={onClose}
            startIcon={<Close />}
            sx={{ color: colors.accent }}
          >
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
          >
            Guardar
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default ClientFormE;

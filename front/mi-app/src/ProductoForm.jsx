"use client"

import { useState, useEffect } from "react"
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from "@mui/material"
import { Save, Close } from "@mui/icons-material"
import { colors } from "./Inicio"
import axios from "axios"
import { AUTH_URL } from "./axios.js"

const ProductForm = ({
  producto,
  onProductoAgregado,
  open,
  onClose,
  setSnackbarOpen,
  setSnackbarMessage,
  setSnackbarSeverity,
}) => {
  const [formData, setFormData] = useState({
    nombre: "",
    precio: "",
    descripcion: "",
    stockActual: "",
    imagen: "",
    categoria: "",
  })

  const [errors, setErrors] = useState({
    nombre: "",
    precio: "",
    descripcion: "",
    stockActual: "",
    categoria: "",
  })

  // Resetear el formulario cuando se cierra
  useEffect(() => {
    if (producto) {
      setFormData({
        nombre: String(producto.nombre || ""),
        precio: String(producto.precio || ""),
        descripcion: String(producto.descripcion || ""),
        stockActual: String(producto.stockActual || ""),
        imagen: String(producto.imagen || ""),
        categoria: String(producto.categoria || ""),
      })
    } else {
      setFormData({
        nombre: "",
        precio: "",
        descripcion: "",
        stockActual: "",
        imagen: "",
        categoria: "",
      })
    }
  }, [producto])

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

    if (!formData.nombre.trim()) {
      newErrors.nombre = "El nombre es requerido"
      isValid = false
    }

    if (!formData.precio.trim()) {
      newErrors.precio = "El precio es requerido"
      isValid = false
    } else if (isNaN(Number(formData.precio)) || Number(formData.precio) < 0) {
      newErrors.precio = "El precio debe ser un número válido mayor o igual a 0"
      isValid = false
    }

    if (!formData.descripcion.trim()) {
      newErrors.descripcion = "La descripción es requerida"
      isValid = false
    }

    if (!formData.stockActual.trim()) {
      newErrors.stockActual = "El stock actual es requerido"
      isValid = false
    } else if (isNaN(Number(formData.stockActual)) || Number(formData.stockActual) < 1) {
      newErrors.stockActual = "El stock debe ser un número válido mayor a 0"
      isValid = false
    }

    if (!formData.categoria.trim()) {
      newErrors.categoria = "La categoría es requerida"
      isValid = false
    }

    setErrors(newErrors)
    return isValid
  }

  const handleGuardar = async () => {
    if (!validateForm()) return

    const nuevoProducto = {
      nombre: formData.nombre,
      precio: Number(formData.precio),
      descripcion: formData.descripcion,
      stockActual: Number(formData.stockActual),
      stockMinimo: 0, // Valor por defecto
      imagen: formData.imagen,
      categoria: formData.categoria,
    }

    try {
      let response

      if (producto && producto.id) {
        // PUT para actualizar
        response = await axios.put(`${AUTH_URL}/Producto/${producto.id}`, nuevoProducto)
        setSnackbarMessage("Producto actualizado con éxito")
        setSnackbarSeverity("success")
      } else {
        // POST para crear
        response = await axios.post(`${AUTH_URL}/Producto`, nuevoProducto)
        setSnackbarMessage("Producto creado con éxito")
        setSnackbarSeverity("success")
      }

      // Axios maneja status 204 sin body correctamente
      setSnackbarOpen(true)
      onProductoAgregado(response.data || null)
      onClose()
    } catch (error) {
      if (error.response) {
        console.error("Error del servidor:", error.response.data)
        setSnackbarMessage("Error al guardar el producto")
        setSnackbarSeverity("error")
        setSnackbarOpen(true)
      } else {
        console.error("Error de red o desconocido:", error.message)
        setSnackbarMessage("Error de conexión")
        setSnackbarSeverity("error")
        setSnackbarOpen(true)
      }
    }
  }

  return (
    <>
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
          {producto?.id ? "Editar Producto" : "Agregar Nuevo Producto"}
        </DialogTitle>
        <DialogContent dividers sx={{ bgcolor: colors.background }}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, p: 1 }}>
            <TextField
              label="Nombre"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              fullWidth
              error={!!errors.nombre}
              helperText={errors.nombre}
              required
              InputLabelProps={{ style: { color: colors.text } }}
            />

            <TextField
              label="Precio"
              name="precio"
              type="number"
              value={formData.precio}
              onChange={handleChange}
              fullWidth
              error={!!errors.precio}
              helperText={errors.precio}
              required
              InputLabelProps={{ style: { color: colors.text } }}
              inputProps={{ min: 0, step: "0.01" }}
            />

            <TextField
              label="Descripción"
              name="descripcion"
              value={formData.descripcion}
              onChange={handleChange}
              fullWidth
              multiline
              rows={3}
              error={!!errors.descripcion}
              helperText={errors.descripcion}
              required
              InputLabelProps={{ style: { color: colors.text } }}
            />

            <TextField
              label="Stock Actual"
              name="stockActual"
              type="number"
              value={formData.stockActual}
              onChange={handleChange}
              fullWidth
              error={!!errors.stockActual}
              helperText={errors.stockActual}
              required
              InputLabelProps={{ style: { color: colors.text } }}
              inputProps={{ min: 0 }}
            />

            <TextField
              label="URL de Imagen"
              name="imagen"
              value={formData.imagen}
              onChange={handleChange}
              fullWidth
              InputLabelProps={{ style: { color: colors.text } }}
              placeholder="https://ejemplo.com/imagen.jpg"
            />

            <TextField
              label="Categoría"
              name="categoria"
              value={formData.categoria}
              onChange={handleChange}
              fullWidth
              error={!!errors.categoria}
              helperText={errors.categoria}
              required
              InputLabelProps={{ style: { color: colors.text } }}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2, bgcolor: colors.selected }}>
          <Button onClick={onClose} startIcon={<Close />} sx={{ color: colors.accent }}>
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

export default ProductForm

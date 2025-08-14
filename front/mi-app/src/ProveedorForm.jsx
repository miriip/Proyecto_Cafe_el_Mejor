import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Backdrop,
} from "@mui/material";
import { Save, Close } from "@mui/icons-material";
import { colors } from "./Inicio";
import axios from "axios";
import { AUTH_URL } from "./axios.js";

const ProveedorForm = ({
  open,
  onClose,
  proveedor,
  onProveedorGuardado,
  proveedores,
  setSnackbarOpen,
  setSnackbarMessage,
  setSnackbarSeverity,
}) => {
  const [formData, setFormData] = useState({
    id: null,
    nombre: "",
    cuit: "",
    direccion: "",
    correo: "",
    localidad: "",
  });

  const [errors, setErrors] = useState({
    nombre: "",
    cuit: "",
    correo: "",
  });

  useEffect(() => {
    if (proveedor) {
      setFormData({
        id: proveedor.id ?? null,
        nombre: proveedor.nombre || "",
        cuit: proveedor.cuit ? String(proveedor.cuit) : "",
        direccion: proveedor.direccion || "",
        correo: proveedor.correo || "",
        localidad: proveedor.localidad || "",
      });
      setErrors({
        nombre: "",
        cuit: "",
        correo: "",
      });
    } else {
      setFormData({
        id: null,
        nombre: "",
        cuit: "",
        direccion: "",
        correo: "",
        localidad: "",
      });
      setErrors({
        nombre: "",
        cuit: "",
        correo: "",
      });
    }
  }, [proveedor]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "cuit") {
      if (!/^\d{0,11}$/.test(value)) return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

 const validateForm = () => {
  let isValid = true;
  const newErrors = {};

  const nombreNormalizado = formData.nombre.trim().toLowerCase();
  const cuitActual = formData.cuit.trim();
  const idActual = formData.id;

  // Verifica si el nombre ya existe en otro proveedor
  const nombreDuplicado = proveedores.some(p =>
    p.nombre.trim().toLowerCase() === nombreNormalizado && p.id !== idActual
  );
  if (!formData.nombre.trim()) {
    newErrors.nombre = "El nombre es requerido";
    isValid = false;
  } else if (nombreDuplicado) {
    newErrors.nombre = "Ya existe un proveedor con ese nombre";
    isValid = false;
  }

  // Verifica CUIT
  if (!cuitActual) {
    newErrors.cuit = "El CUIT es requerido";
    isValid = false;
  } else if (!/^\d{11}$/.test(cuitActual)) {
    newErrors.cuit = "El CUIT debe tener 11 dígitos numéricos";
    isValid = false;
  } else {
    const cuitDuplicado = proveedores.some(p =>
      String(p.cuilt).padStart(11, "0") === cuitActual && p.id !== idActual
    );
    if (cuitDuplicado) {
      newErrors.cuit = "Ya existe un proveedor con ese CUIT";
      isValid = false;
    }
  }

  // Verifica correo
  if (!formData.correo.trim()) {
    newErrors.correo = "El correo es requerido";
    isValid = false;
  } else if (!/\S+@\S+\.\S+/.test(formData.correo)) {
    newErrors.correo = "Correo inválido";
    isValid = false;
  }

  setErrors(newErrors);
  return isValid;
};



  const handleGuardar = async () => {
    if (!validateForm()) return;

    const nuevoProveedor = {
      nombre: formData.nombre,
      cuit: formData.cuit,
      direccion: formData.direccion,
      correo: formData.correo,
      localidad: formData.localidad,
    };

    try {
      if (formData.id) {
        // PUT para editar
        await axios.put(
          `${AUTH_URL}/Proveedor/${formData.id}`,
          nuevoProveedor
        );
        setSnackbarMessage("Proveedor actualizado con éxito");
        setSnackbarSeverity("success");
      } else {
        // POST para crear nuevo
        await axios.post(`${AUTH_URL}/Proveedor/Registrar`, nuevoProveedor);
        setSnackbarMessage("Proveedor creado con éxito");
        setSnackbarSeverity("success");
      }

      setSnackbarOpen(true);
      onProveedorGuardado && onProveedorGuardado();
      onClose();
    } catch (error) {
      console.error("Error al guardar proveedor:", error);
      setSnackbarMessage("Error al guardar proveedor");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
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
          {formData.id ? "Editar Proveedor" : "Nuevo Proveedor"}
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
              label="CUIT"
              name="cuit"
              value={formData.cuit}
              onChange={handleChange}
              fullWidth
              error={!!errors.cuit}
              helperText={errors.cuit}
              required
              inputProps={{ maxLength: 11 }}
              InputLabelProps={{ style: { color: colors.text } }}
            />
            <TextField
              label="Dirección"
              name="direccion"
              value={formData.direccion}
              onChange={handleChange}
              fullWidth
              required
              error={!!errors.direccion}
              helperText={errors.direccion}
              InputLabelProps={{ style: { color: colors.text } }}
            />
            <TextField
              label="Correo"
              name="correo"
              type="email"
              value={formData.correo}
              onChange={handleChange}
              fullWidth
              error={!!errors.correo}
              helperText={errors.correo}
              required
              InputLabelProps={{ style: { color: colors.text } }}
            />
            
            <TextField
              label="Localidad"
              name="localidad"
              value={formData.localidad}
              onChange={handleChange}
              fullWidth
              required
              error={!!errors.localidad}
              helperText={errors.localidad}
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
  );
};

export default ProveedorForm;

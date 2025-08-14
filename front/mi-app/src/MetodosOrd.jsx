"use client"
import { useState } from "react"
import {
  Box,
  TextField,
  IconButton,
  Typography,
  Card,
  CardContent,
  Stack,
  Divider,
  Tooltip,
  InputAdornment,
  Button,
  Snackbar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material"
import DeleteIcon from "@mui/icons-material/Delete"
import EditIcon from "@mui/icons-material/Edit"
import LocalShippingIcon from "@mui/icons-material/LocalShipping"
import SearchIcon from "@mui/icons-material/Search"
import ClearIcon from "@mui/icons-material/Clear"
import axios from "axios"
import { AUTH_URL } from "./axios.js";

const colors = {
  background: "#FAF5EF",
  paper: "#FFF8F0",
  heading: "#6F4E37",
  accent: "#A9746E",
  text: "#4E342E",
  button: "#7B4B3A",
  buttonHover: "#6B3E2A",
  selected: "#F5EBDD",
  border: "#D7BFAE",
  shadow: "rgba(123, 75, 58, 0.2)",
  icon: "#4E342E"
}

const MetodosOrd = ({ volver }) => {
  const [ordenes, setOrdenes] = useState([])
  const [search, setSearch] = useState("")
  const [filtered, setFiltered] = useState([])
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" })
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedOrden, setSelectedOrden] = useState(null)

  const handleCloseSnackbar = () => setSnackbar((prev) => ({ ...prev, open: false }))

  const handleListar = async () => {
    try {
      const response = await axios.get(`${AUTH_URL}/OrdenDeCompra/Listar`)
      const ordenes = response.data.ordenDeCompras || response.data.OrdenDeCompras || []
      setOrdenes(ordenes)
      setFiltered(ordenes)
    } catch (error) {
      console.error("Error al listar órdenes:", error)
      setOrdenes([])
      setFiltered([])
    }
  }

  const handleSearch = () => {
    if (!search.trim()) return
    const lowerSearch = search.toLowerCase()
    const res = ordenes.filter((o) => o.proveedor?.nombre?.toLowerCase().includes(lowerSearch))
    setFiltered(res)
  }

  const handleClear = () => {
    setSearch("")
    setFiltered(ordenes)
  }

const ordenarPorId = (arr) => [...arr].sort((a, b) => a.id - b.id)

  const handleEliminar = async (id) => {
    try {
      await axios.delete(`${AUTH_URL}/OrdenDeCompra/Eliminar/${id}`)
      const nuevas = ordenes.filter((o) => o.id_ordenCompra !== id)
      const ordenadas = ordenarPorId(nuevas)
      setOrdenes(ordenadas)
      setFiltered(ordenadas)
      await handleListar();
    } catch (error) {
      console.error("Error al eliminar orden:", error)
    }
  }

  const handleModificar = (orden) => {
    setSnackbar({ open: true, message: "Funcionalidad de modificar aún no implementada.", severity: "info" })
  }

  const handleOpenDetalle = (orden) => {
    setSelectedOrden(orden)
    setModalOpen(true)
  }

  const handleCloseModal = () => {
    setModalOpen(false)
    setSelectedOrden(null)
  }

  return (
    <Box sx={{ p: 4, backgroundColor: colors.background, minHeight: "100vh" }}>
      <Card sx={{ p: 3, boxShadow: `4px 4px 12px ${colors.shadow}`, borderRadius: 4, backgroundColor: colors.paper }}>
        <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 3 }}>
          <LocalShippingIcon sx={{ color: colors.heading, fontSize: 32 }} />
          <Typography variant="h4" sx={{ color: colors.heading, fontWeight: 700 }}>
            Órdenes de Compra - El Mejor
          </Typography>
        </Stack>

        <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 4 }}>
          <TextField
            label="Buscar por proveedor"
            variant="outlined"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") handleSearch() }}
            fullWidth
            sx={{ backgroundColor: "#fff", borderRadius: 2, boxShadow: `2px 2px 6px ${colors.shadow}` }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={handleSearch}><SearchIcon /></IconButton>
                  {search && <IconButton onClick={handleClear}><ClearIcon /></IconButton>}
                </InputAdornment>
              ),
            }}
          />

          <Button variant="contained" sx={{ backgroundColor: colors.button, "&:hover": { backgroundColor: colors.buttonHover }, borderRadius: 2, textTransform: "none", fontWeight: "bold", boxShadow: `2px 2px 6px ${colors.shadow}` }} onClick={handleListar}>Ver órdenes</Button>
        
        </Stack>

        <Divider sx={{ borderColor: colors.border, mb: 3 }} />

        <Box sx={{ backgroundColor: colors.selected, borderRadius: 3, p: 3, maxHeight: 500, overflowY: "auto" }}>
          {filtered.length === 0 ? (
            <Typography variant="body1" color="textSecondary">No hay órdenes encontradas.</Typography>
          ) : (
            filtered.map((orden) => (
              <Card key={orden.IdOrdenDeCompra} variant="outlined" sx={{ mb: 2, p: 2, backgroundColor: "#fff", borderRadius: 3, display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: `2px 2px 6px ${colors.shadow}` }}>
                <CardContent sx={{ p: 0 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>Orden #{orden.idOrdenDeCompra}</Typography>
                  <Typography variant="body2">Fecha: {orden.fecha}</Typography>
                  <Typography variant="body2">Proveedor: {orden.proveedor?.nombre}</Typography>
                  <Typography variant="body2">Cantidad de productos: {orden.cantidad}</Typography>
                  <Typography variant="body2">Total: ${orden.subtotal}</Typography>
                </CardContent>

                <Stack spacing={1} alignItems="center">
                  <Tooltip title="Eliminar">
                    <IconButton sx={{ color: colors.icon, fontSize: "18px" }} onClick={() => handleEliminar(orden.idOrdenDeCompra)}><DeleteIcon fontSize="small" /></IconButton>
                  </Tooltip>
                  <Button onClick={() => handleOpenDetalle(orden)} size="small">Ver</Button>
                </Stack>
              </Card>
            ))
          )}
        </Box>

        <Box mt={4} textAlign="center">
          <Button onClick={() => volver("menu")} sx={{ backgroundColor: colors.accent, color: "#fff", fontWeight: "bold", borderRadius: 2, px: 5, "&:hover": { backgroundColor: "#6B3E2A" } }}>
            Volver
          </Button>
        </Box>
      </Card>

      <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={handleCloseSnackbar} anchorOrigin={{ vertical: "top", horizontal: "center" }}>
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: "100%" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>

      <Dialog open={modalOpen} onClose={handleCloseModal} maxWidth="sm" fullWidth PaperProps={{ sx: { backgroundColor: colors.paper, borderRadius: 3, boxShadow: `4px 4px 12px ${colors.shadow}` } }}>
        <DialogTitle sx={{ backgroundColor: colors.heading, color: "#fff", textAlign: "center", fontWeight: "bold" }}>Detalle de Orden de Compra</DialogTitle>

        <DialogContent sx={{ p: 3 }}>
          {selectedOrden && (
            <Box sx={{ backgroundColor: "#fff", p: 3, borderRadius: 2, border: `2px dashed ${colors.border}`, fontFamily: "monospace" }}>
              <Typography variant="body2"><strong>Orden #:</strong> {selectedOrden.idOrdenDeCompra}</Typography>
              <Typography variant="body2"><strong>Fecha:</strong> {selectedOrden.fecha}</Typography>
              <Typography variant="body2"><strong>Proveedor:</strong> {selectedOrden.proveedor?.nombre}</Typography>
              <Typography variant="body2" sx={{ mt: 2, fontWeight: "bold" }}>PRODUCTOS:</Typography>
              <Typography variant="body2">Cantidad: {selectedOrden.cantidad}</Typography>
              <Typography variant="body2">Precio Total: ${selectedOrden.subtotal}</Typography>
            </Box>
          )}
        </DialogContent>

        <DialogActions sx={{ justifyContent: "center", p: 2 }}>
          <Button onClick={handleCloseModal} variant="contained" sx={{ backgroundColor: colors.button, "&:hover": { backgroundColor: colors.buttonHover }, borderRadius: 2, px: 4 }}>
            Cerrar
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default MetodosOrd

import { useState } from "react"
import {
  Box,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  Tooltip,
  IconButton,
  Snackbar,
  Alert,
} from "@mui/material"
import { Add, Search, Edit, Delete } from "@mui/icons-material"
import { colors } from "./Inicio"
import axios from "axios"
import ProductForm from "./ProductoForm"
import { AUTH_URL } from "./axios.js"

const ProductList = ({ productos, setProductos, cargarProductos }) => {
  const [searchTerm, setSearchTerm] = useState("")
  const [snackbarOpen, setSnackbarOpen] = useState(false)
  const [snackbarMessage, setSnackbarMessage] = useState("")
  const [snackbarSeverity, setSnackbarSeverity] = useState("success")

  const [openForm, setOpenForm] = useState(false)
  const [productoEditado, setProductoEditado] = useState(null)

  const handleOpenForm = () => {
    setProductoEditado(null)
    setOpenForm(true)
  }

  const handleCloseForm = () => {
    setOpenForm(false)
    setProductoEditado(null)
  }

  const handleProductoAgregado = async () => {
    await cargarProductos()
    setOpenForm(false)
    setProductoEditado(null)
    setSnackbarMessage("Producto agregado correctamente")
    setSnackbarSeverity("success")
    setSnackbarOpen(true)
  }

  const handleEliminar = async (id) => {
    const confirmar = window.confirm("¿Estás seguro de que deseas eliminar este producto?")
    if (!confirmar) return

    try {
      await axios.delete(`${AUTH_URL}/Producto/${id}`)
      await cargarProductos()
      setSnackbarMessage("Producto eliminado correctamente")
      setSnackbarSeverity("success")
      setSnackbarOpen(true)
    } catch (error) {
      setSnackbarMessage("Ocurrió un error al eliminar el producto")
      setSnackbarSeverity("error")
      setSnackbarOpen(true)
    }
  }

  const filteredProducts = (productos ?? []).filter(
    (product) =>
      String(product.nombre ?? "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      String(product.descripcion ?? "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      String(product.categoria ?? "").toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Button variant="contained" onClick={handleOpenForm} startIcon={<Add />} sx={{ bgcolor: colors.navbar }}>
          Nuevo Producto
        </Button>
      </Box>

      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <TextField
          placeholder="Buscar producto..."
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

      <Paper>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: "bold", bgcolor: colors.button, color: "white" }}>Imagen</TableCell>
                <TableCell sx={{ fontWeight: "bold", bgcolor: colors.button, color: "white" }}>Nombre</TableCell>
                <TableCell sx={{ fontWeight: "bold", bgcolor: colors.button, color: "white" }}>Precio</TableCell>
                <TableCell sx={{ fontWeight: "bold", bgcolor: colors.button, color: "white" }}>Descripción</TableCell>
                <TableCell sx={{ fontWeight: "bold", bgcolor: colors.button, color: "white" }}>Stock Actual</TableCell>
                <TableCell sx={{ fontWeight: "bold", bgcolor: colors.button, color: "white" }}>Categoría</TableCell>
                <TableCell sx={{ fontWeight: "bold", bgcolor: colors.button, color: "white" }}>Modificar</TableCell>
                <TableCell sx={{ fontWeight: "bold", bgcolor: colors.button, color: "white" }}>Eliminar</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <TableRow key={product.id} hover>
                    <TableCell>
                      {product.imagen ? (
                        <img
                          src={`/images/${product.imagen}`}
                          alt={product.nombre}
                          style={{ width: 50, height: 50, objectFit: "cover", borderRadius: 4 }}
                          onError={(e) => {
                            e.target.src = "https://via.placeholder.com/50x50"
                          }}
                        />
                      ) : (
                        <Box
                          sx={{
                            width: 50,
                            height: 50,
                            bgcolor: "#f0f0f0",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            borderRadius: 1,
                          }}
                        >
                          <Typography variant="caption" color="textSecondary">
                            Sin imagen
                          </Typography>
                        </Box>
                      )}
                    </TableCell>
                    <TableCell>{product.nombre}</TableCell>
                    <TableCell>${product.precio?.toFixed(2) ?? "0.00"}</TableCell>
                    <TableCell>
                      <Typography
                        variant="body2"
                        sx={{
                          maxWidth: 200,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {product.descripcion ?? "-"}
                      </Typography>
                    </TableCell>
                    <TableCell>{product.stockActual ?? 0}</TableCell>
                    <TableCell>{product.categoria ?? "-"}</TableCell>

                    <TableCell align="center">
                      <Tooltip title="Editar">
                        <IconButton
                          aria-label="Editar producto"
                          color="primary"
                          onClick={() => {
                            setProductoEditado(product)
                            setOpenForm(true)
                          }}
                        >
                          <Edit />
                        </IconButton>
                      </Tooltip>
                    </TableCell>

                    <TableCell align="center">
                      <Tooltip title="Eliminar">
                        <IconButton
                          aria-label="Eliminar producto"
                          color="error"
                          onClick={() => handleEliminar(product.id)}
                        >
                          <Delete />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={8} align="center" sx={{ py: 3 }}>
                    <Typography variant="body1" color="#000000">
                      {searchTerm ? "No se encontraron productos con esa búsqueda" : "No hay productos registrados"}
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

      <ProductForm
        open={openForm}
        onClose={handleCloseForm}
        producto={productoEditado}
        onProductoAgregado={handleProductoAgregado}
        setSnackbarOpen={setSnackbarOpen}
        setSnackbarMessage={setSnackbarMessage}
        setSnackbarSeverity={setSnackbarSeverity}
      />
    </Box>
  )
}

export default ProductList

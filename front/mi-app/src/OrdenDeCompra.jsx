import {
  Box, Typography, TextField, Button, Grid,
  Table, TableHead, TableRow, TableCell,
  TableBody, Paper, Divider
} from '@mui/material';
import { useState, useEffect } from 'react';
import Autocomplete from '@mui/material/Autocomplete';
import axios from 'axios';
import { Snackbar, Alert } from "@mui/material";
import MetodosOrd from './MetodosOrd'; // ✅ NUEVA IMPORTACIÓN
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
  shadow: "rgba(123, 75, 58, 0.2)"
};

const OrdenCompra = ({cargarProductos}) => {
  const [verPedidosActivos, setVerPedidosActivos] = useState(false); // ✅ NUEVO ESTADO

  const [proveedor, setProveedor] = useState("");
  const [direccion, setDireccion] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [fecha, setFecha] = useState("");
  const [cuit, setCuit] = useState("");

  const [producto, setProducto] = useState("");
  const [precioUnitario, setPrecioUnitario] = useState("");
  const [cantidad, setCantidad] = useState("");
  const [productos, setProductos] = useState([]);
  const [subtotal, setSubtotal] = useState("0.00");

  const [listaProductos, setListaProductos] = useState([]);
  const [listaProveedores, setListaProveedores] = useState([]);
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);
  const [proveedorSeleccionado, setProveedorSeleccionado] = useState(null);


  const [mensaje, setMensaje] = useState("");
  const [tipoMensaje, setTipoMensaje] = useState("success");
  const [openSnackbar, setOpenSnackbar] = useState(false);




  useEffect(() => {
    axios.get(`${AUTH_URL}/Producto`)
      .then(res => setListaProductos(res.data))
      .catch(err => console.error("Error cargando productos", err));

    axios.get(`${AUTH_URL}/Proveedor/Listar`)
      .then(res => setListaProveedores(res.data.proveedores))
      .catch(err => console.error("Error cargando proveedores", err));
  }, []);







  const agregarProducto = () => {
  const precio = parseFloat(precioUnitario);
  const cant = parseFloat(cantidad);

  if (!productoSeleccionado) {
    mostrarMensaje("Seleccioná un producto.", "error");
    return;
  }
  if (isNaN(precio) || isNaN(cant) || cant <= 0) {
    mostrarMensaje("Ingresá una cantidad válida.", "error");
    return;
  }

  const total = precio * cant;
  const nuevoItem = {
    idProducto: productoSeleccionado.id,
    producto: productoSeleccionado.nombre,
    precioUnitario: precio,
    cantidad: cant,
    total
  };

  setProductos([...productos, nuevoItem]);
  setProductoSeleccionado(null);
  setProducto("");
  setPrecioUnitario("");
  setCantidad("");
  mostrarMensaje("Producto agregado correctamente", "success");
};


  const mostrarMensaje = (texto, tipo = "success") => {
  setMensaje(texto);
  setTipoMensaje(tipo);
  setOpenSnackbar(true);
};








  useEffect(() => {
    const total = productos.reduce((acc, p) => acc + p.total, 0);
    setSubtotal(total.toFixed(2));
  }, [productos]);

  const registrarOrden = async () => {
  const errores = [];

  if (!proveedorSeleccionado) errores.push("Seleccioná un proveedor.");
  if (!direccion) errores.push("Ingresá una dirección.");
  if (!ciudad) errores.push("Ingresá una ciudad.");
  if (!fecha) errores.push("Seleccioná una fecha.");
  if (productos.length === 0) errores.push("Agregá al menos un producto.");

  if (errores.length > 0) {
    mostrarMensaje(errores.join("\n"), "error");
    return;
  }

  const cantidadTotal = productos.reduce((acc, p) => acc + p.cantidad, 0);

  const orden = {
    proveedorCuit: proveedorSeleccionado.cuit,
    direccion,
    ciudad,
    cantidad: cantidadTotal,
    fecha,
    subtotal: parseFloat(subtotal),
    productos: productos.map(p => ({
      idProducto: p.idProducto,
      cantidad: p.cantidad
    }))
  };

  try {
  await axios.post(`${AUTH_URL}/OrdenDeCompra/Registrar`, orden);
  mostrarMensaje("Orden registrada exitosamente.");
  await cargarProductos();
  // Limpiar campos:
  setProveedorSeleccionado(null);
  setDireccion("");
  setCiudad("");
  setFecha("");
  setProductos([]);
  setSubtotal("0.00");
} catch (err) {
  console.error("Error al registrar orden:", err);
  mostrarMensaje("Error al registrar orden.", "error");
}
};


  const verPedidos = () => {
    setVerPedidosActivos(true); // ✅ MOSTRAR COMPONENTE DE PEDIDOS
  };

  const handleCantidadChange = (e) => {
    let value = e.target.value;
    if (value === "") {
      setCantidad("");
      return;
    }
    const numValue = Math.min(Math.max(Number(value), 1), 100);
    setCantidad(numValue.toString());
  };

const hoy = new Date();
const fechaActualStr = hoy.toISOString().split("T")[0];
  // ✅ Mostrar MetodosOrd si se activó "Ver Pedidos"
  if (verPedidosActivos) {
    return <MetodosOrd volver={() => setVerPedidosActivos(false)} />;
  }

  return (
  <Box
  sx={{
    p: 4,
    backgroundColor: 'transparent',
    minHeight: "auto", // 👈 CAMBIAR ESTO
    color: colors.text,
    fontFamily: "'Courier New', Courier, monospace",
    boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.3)',
    borderRadius: 2,
  }}
>
      <Typography variant="h4" gutterBottom sx={{ color: colors.heading, fontWeight: "700", mb: 4, textShadow: `1px 1px 2px ${colors.shadow}` }}>
        Registrar Orden de Compra
      </Typography>

      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Box border={1} borderColor="grey.300" borderRadius={2} p={3} sx={{ backgroundColor: colors.paper, boxShadow: `2px 2px 8px ${colors.shadow}`, minHeight: 180 }}>
            <Typography variant="h6" sx={{ color: colors.heading, fontWeight: 'bold', mb: 2 }}>
              Información del Proveedor
            </Typography>
            <Autocomplete
              options={listaProveedores}
              getOptionLabel={(option) => option.nombre}
              value={proveedorSeleccionado}
              onChange={(event, newValue) => {
                setProveedorSeleccionado(newValue);
                setProveedor(newValue?.nombre || '');
                setCuit(newValue?.cuit || '');
              }}
              renderInput={(params) => (
                <TextField {...params} label="Nombre Proveedor" fullWidth sx={{ mb: 2 }} />
              )}
            />
            <TextField
              label="CUIT"
              value={cuit}
              fullWidth
              InputProps={{ readOnly: true }}
              sx={{ mb: 2, pointerEvents: "none" }}
            />
          </Box>
        </Grid>

        <Grid item xs={12} md={6}>
          <Box border={1} borderColor="grey.300" borderRadius={2} p={3} sx={{ backgroundColor: colors.paper, boxShadow: `2px 2px 8px ${colors.shadow}`, minHeight: 180 }}>
            <Typography variant="h6" sx={{ color: colors.heading, fontWeight: 'bold', mb: 2 }}>
              Detalles del Pedido
            </Typography>
            <TextField label="Dirección" value={direccion} onChange={(e) => setDireccion(e.target.value)} fullWidth sx={{ mb: 2 }} />
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField label="Ciudad" value={ciudad} onChange={(e) => setCiudad(e.target.value)} fullWidth />
              </Grid>
              <Grid item xs={6}>
                <TextField
  label="Fecha"
  type="date"
  value={fecha}
  onChange={(e) => setFecha(e.target.value)}
  fullWidth
  InputLabelProps={{ shrink: true }}
  inputProps={{ max: fechaActualStr, min: fechaActualStr }}
/>
              </Grid>
            </Grid>
          </Box>
        </Grid>
      </Grid>

      <Divider sx={{ my: 4, borderColor: colors.border, opacity: 0.6 }} />

      <Typography variant="h6" sx={{ color: colors.heading, fontWeight: 'bold', mb: 2 }}>
        Información del Producto
      </Typography>

      <Grid container spacing={2}>
        <Grid item xs={12} md={3.5}>
          <Autocomplete
            options={listaProductos}
            getOptionLabel={(option) => option.nombre}
            value={productoSeleccionado}
            onChange={(event, newValue) => {
              setProductoSeleccionado(newValue);
              setProducto(newValue ? newValue.nombre : '');
              setPrecioUnitario(newValue ? newValue.precio.toString() : '');
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Producto"
                fullWidth
                sx={{ backgroundColor: colors.paper, borderRadius: 2 }}
                InputProps={{
                  ...params.InputProps,
                  style: { minWidth: '300px' }
                }}
              />
            )}
          />
        </Grid>
        <Grid item xs={6} md={2}>
          <TextField
            label="Precio Unitario"
            value={precioUnitario}
            fullWidth
            InputProps={{ readOnly: true }}
            sx={{ pointerEvents: "none" }}
          />
        </Grid>
        <Grid item xs={6} md={1.5}>
          <TextField
            label="Cantidad"
            type="number"
            value={cantidad}
            onChange={handleCantidadChange}
            inputProps={{ min: 1, max: 100 }}
            fullWidth
          />
        </Grid>
        <Grid item xs={12} md={2.5}>
          <Button fullWidth onClick={agregarProducto} sx={{
            backgroundColor: colors.button,
            color: "#fff",
            fontWeight: "600",
            fontSize: "1rem",
            textTransform: "none",
            borderRadius: 3,
            "&:hover": { backgroundColor: colors.buttonHover }
          }}>
            Agregar Producto
          </Button>
        </Grid>
        <Grid item xs={12} md={2.5}>
          <Button fullWidth onClick={verPedidos} sx={{
            backgroundColor: colors.button,
            color: "#fff",
            fontWeight: "600",
            fontSize: "1rem",
            textTransform: "none",
            borderRadius: 3,
            "&:hover": { backgroundColor: colors.buttonHover }
          }}>
            Ver Ordenes de Compra
          </Button>
        </Grid>
      </Grid>

      <Paper sx={{ mt: 5, backgroundColor: colors.paper, borderRadius: 3, boxShadow: `4px 4px 12px ${colors.shadow}`, overflowX: "auto" }}>
        <Table sx={{ minWidth: 650 }}>
          <TableHead sx={{ backgroundColor: colors.selected }}>
            <TableRow>
              <TableCell sx={{ fontWeight: "700", color: colors.heading }}>Producto</TableCell>
              <TableCell sx={{ fontWeight: "700", color: colors.heading }}>Precio Unitario</TableCell>
              <TableCell sx={{ fontWeight: "700", color: colors.heading }}>Cantidad</TableCell>
              <TableCell sx={{ fontWeight: "700", color: colors.heading }}>Total</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {productos.map((p, i) => (
              <TableRow key={i} sx={{ "&:hover": { backgroundColor: "#E0C097" } }}>
                <TableCell>{p.producto}</TableCell>
                <TableCell>${p.precioUnitario.toFixed(2)}</TableCell>
                <TableCell>{p.cantidad}</TableCell>
                <TableCell>${p.total.toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      <Box sx={{ mt: 4 }}>
        <Divider sx={{ my: 3, borderColor: colors.border, opacity: 0.6 }} />
        <TextField
          label="Subtotal"
          value={`$${subtotal}`}
          InputProps={{ readOnly: true }}
          fullWidth
          sx={{
            backgroundColor: colors.paper,
            borderRadius: 2,
            boxShadow: `2px 2px 6px ${colors.shadow}`,
            "& .MuiOutlinedInput-root": { borderRadius: 2 },
          }}
        />
        <Button
          onClick={registrarOrden}
          variant="contained"
          fullWidth
          sx={{
            mt: 3,
            backgroundColor: colors.button,
            color: "white",
            fontWeight: "bold",
            fontSize: "1.1rem",
            borderRadius: 3,
            '&:hover': { backgroundColor: colors.buttonHover }
          }}
        >
          Registrar Orden
        </Button>
      </Box>
      <Snackbar
        open={openSnackbar}
        autoHideDuration={4000}
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setOpenSnackbar(false)}
          severity={tipoMensaje}
          variant="filled"
          sx={{ width: "100%" }}
        >
          <span style={{ whiteSpace: "pre-line" }}>{mensaje}</span>
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default OrdenCompra;
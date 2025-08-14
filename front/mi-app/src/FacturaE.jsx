import { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  TextField,
  Button,
  Grid,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Divider,
  ToggleButtonGroup,
  ToggleButton,
  Autocomplete,
} from "@mui/material";
import QrCodeIcon from "@mui/icons-material/QrCode2";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import PaymentIcon from "@mui/icons-material/Payment";
import MostrarFacE from './MetodosFacE';
import { AUTH_URL } from "./axios.js";
import { Snackbar, Alert } from "@mui/material";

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
};

const FacturaE = () => {
  const hoy = new Date().toISOString().split("T")[0];

  const [Documento, setDocumento] = useState("");
  const [Cantidad_producto, set_Cantidad_producto] = useState("");
  const [Precio_total, set_Precio_total] = useState("");
  const [Producto, set_Producto] = useState(null);
  const [metodo_de_pago, set_metodo_de_pago] = useState("");
  const [Precio_unitario, set_Precio_unitario] = useState("");
  const [productos, setProductos] = useState([]);
  const [listaProductos, setListaProductos] = useState([]);
  const [idProducto, set_idProducto] = useState("");
  const [mostrarMetodosFac, setMostrarMetodosFac] = useState(false);

  const [mensaje, setMensaje] = useState("");
  const [tipoMensaje, setTipoMensaje] = useState("success");
  const [openSnackbar, setOpenSnackbar] = useState(false);

  useEffect(() => {
    axios
      .get(`${AUTH_URL}/Producto`)
      .then((res) => {
        console.log("Productos desde el backend:", res.data);
        setListaProductos(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  useEffect(() => {
    if (Producto) {
      set_idProducto(Producto.id.toString());
      set_Precio_unitario(Producto.precio.toString());
    } else {
      set_idProducto("");
      set_Precio_unitario("");
    }
  }, [Producto]);

  const agregarProducto = () => {
    const erroresLocales = [];
    if (!Producto || !Cantidad_producto || !Precio_unitario || !idProducto) {
      erroresLocales.push("• Completa todos los campos antes de agregar el producto");
    }

    const precio = parseFloat(Precio_unitario);
    const cantidad = parseInt(Cantidad_producto);

    if (isNaN(cantidad) || cantidad <= 0) {
      erroresLocales.push("• La cantidad debe ser un número mayor a 0");
    }

    if (cantidad > Producto.stockActual) {
      erroresLocales.push(`• Stock insuficiente.`);
    }

    if (erroresLocales.length > 0) {
      setMensaje(erroresLocales.join("\n"));
      setTipoMensaje("error");
      setOpenSnackbar(true);
      return;
    }

    const subtotal = precio * cantidad;
    const nuevoProducto = {
      idProducto: parseInt(idProducto),
      Producto: Producto.nombre,
      Precio_unitario: precio,
      Cantidad_producto: cantidad,
      subtotal,
    };

    setProductos([...productos, nuevoProducto]);
    set_Producto(null);
    set_Cantidad_producto("");
    set_Precio_unitario("");
    set_idProducto("");
  };

  useEffect(() => {
    const total = productos.reduce((acc, p) => acc + p.subtotal, 0);
    set_Precio_total(total.toFixed(2));
  }, [productos]);

  const registrarFactura = async () => {
    const erroresLocales = [];

    if (!Documento) erroresLocales.push("• Ingresá el DNI del cliente.");
    if (!metodo_de_pago) erroresLocales.push("• Elegí el método de pago.");
    if (productos.length === 0) erroresLocales.push("• Agregá al menos un producto.");

    if (erroresLocales.length > 0) {
      setMensaje(erroresLocales.join("\n"));
      setTipoMensaje("error");
      setOpenSnackbar(true);
      return;
    }

    const cantidadTotal = productos.reduce(
      (acc, p) => acc + p.Cantidad_producto,
      0
    );
    const total = productos.reduce(
      (acc, p) => acc + p.Precio_unitario * p.Cantidad_producto,
      0
    );
    const iva = parseFloat((total * 0.21).toFixed(2));

    const factura = {
      clientedni: parseInt(Documento),
      fecha_emision: hoy,
      metodo_pago: metodo_de_pago,
      cantidadProduct: cantidadTotal,
      precio_total: total,
      iva,
      productos: productos.map((p) => ({
        idProducto: p.idProducto,
        cantidad: p.Cantidad_producto,
      })),
    };

    try {
      const response = await axios.post(`${AUTH_URL}/Factura/Registrar`, factura);
      setMensaje(response.data.mensaje || "Factura registrada correctamente");
      setTipoMensaje("success");
      setOpenSnackbar(true);

      // Limpiar campos
      setDocumento("");
      set_metodo_de_pago("");
      setProductos([]);
      set_Producto(null);
      set_Precio_unitario("");
      set_Cantidad_producto("");
      set_Precio_total("");
      set_idProducto("");
    } catch (error) {
      const mensajeError = error.response?.data;
      if (Array.isArray(mensajeError)) {
        erroresLocales.push(...mensajeError.map(msg => `• ${msg}`));
      } else {
        erroresLocales.push(`• ${mensajeError || "Error al registrar la factura"}`);
      }
      setMensaje(erroresLocales.join("\n"));
      setTipoMensaje("error");
      setOpenSnackbar(true);
    }
  };

  if (mostrarMetodosFac) {
    return <MostrarFacE volver={() => setMostrarMetodosFac(false)} />;
  }

  return (
    <Box
      sx={{
        p: 4,
        backgroundColor: colors.background,
        minHeight: "100vh",
        color: colors.text,
        fontFamily: "'Courier New', Courier, monospace",
      }}
    >
      <Typography
        variant="h4"
        gutterBottom
        sx={{
          color: colors.heading,
          fontWeight: "700",
          mb: 4,
          textAlign: "left",
          textShadow: `1px 1px 2px ${colors.shadow}`,
        }}
      >
        Registrar Factura
      </Typography>

      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Box
            border={1}
            borderColor="grey.300"
            borderRadius={2}
            p={3}
            sx={{
              backgroundColor: colors.paper,
              boxShadow: `2px 2px 8px ${colors.shadow}`,
              minHeight: 140,
            }}
          >
            <Typography
              variant="h6"
              sx={{ color: colors.heading, fontWeight: "bold", mb: 2 }}
            >
              Información de la venta
            </Typography>
            <TextField
              fullWidth
              label="Fecha"
              type="date"
              value={hoy}
              disabled
              InputLabelProps={{ shrink: true }}
              variant="outlined"
            />
          </Box>
        </Grid>

        <Grid item xs={12} md={6}>
          <Box
            border={1}
            borderColor="grey.300"
            borderRadius={2}
            p={3}
            sx={{
              backgroundColor: colors.paper,
              boxShadow: `2px 2px 8px ${colors.shadow}`,
              minHeight: 140,
            }}
          >
            <Typography
              variant="h6"
              sx={{ color: colors.heading, fontWeight: "bold", mb: 2 }}
            >
              Información del cliente
            </Typography>
            <TextField
              fullWidth
              label="Documento"
              value={Documento}
              onChange={(e) => setDocumento(e.target.value)}
              variant="outlined"
              type="number"
              sx={{
                "& .MuiOutlinedInput-root": {
                  color: colors.text,
                  "& fieldset": { borderColor: colors.border, borderRadius: 2 },
                  "&:hover fieldset": { borderColor: colors.accent },
                  "&.Mui-focused fieldset": { borderColor: colors.button },
                },
              }}
            />
          </Box>
        </Grid>
        <Box p={3} sx={{ backgroundColor: colors.paper, minHeight: 140 }}>
          <Button
            onClick={() => setMostrarMetodosFac(true)}
            sx={{
              mt: 2,
              backgroundColor: colors.accent,
              color: "#fff",
              fontWeight: "600",
              borderRadius: 2,
              "&:hover": { backgroundColor: colors.buttonHover },
            }}
            fullWidth
          >
            Ver Facturas
          </Button>
        </Box>
      </Grid>

      <Divider sx={{ my: 4, borderColor: colors.border, opacity: 0.6 }} />

      <Typography
        variant="h6"
        sx={{ color: colors.heading, fontWeight: "bold", mb: 2 }}
      >
        Información del Producto
      </Typography>

      <Grid container spacing={2}>
        <Grid item xs={12} md={2}>
          <TextField
            label="ID Producto"
            value={idProducto}
            disabled
            fullWidth
            sx={{
              backgroundColor: colors.paper,
              borderRadius: 2,
              boxShadow: `2px 2px 6px ${colors.shadow}`,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <Autocomplete
            options={listaProductos}
            getOptionLabel={(option) => option.nombre}
            value={Producto}
            onChange={(event, newValue) => {
              set_Producto(newValue);
            }}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            clearOnEscape
            sx={{ width: "100%" }}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Producto"
                fullWidth
                sx={{
                  backgroundColor: colors.paper,
                  borderRadius: 2,
                  boxShadow: `2px 2px 6px ${colors.shadow}`,
                }}
                inputProps={{
                  ...params.inputProps,
                  style: { minWidth: 280 },
                }}
              />
            )}
          />
        </Grid>
        <Grid item xs={6} md={2}>
          <TextField
            label="Precio Unitario"
            value={Precio_unitario}
            disabled
            fullWidth
          />
        </Grid>
        <Grid item xs={6} md={1.5}>
          <TextField
            label="Cantidad"
            type="number"
            value={Cantidad_producto}
            onChange={(e) => set_Cantidad_producto(e.target.value)}
            inputProps={{ min: 1 }}
            fullWidth
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <Button
            fullWidth
            onClick={agregarProducto}
            sx={{
              backgroundColor: colors.button,
              color: "#fff",
              fontWeight: "600",
              fontSize: "1rem",
              textTransform: "none",
              borderRadius: 3,
              "&:hover": { backgroundColor: colors.buttonHover },
            }}
          >
            Agregar Producto
          </Button>
        </Grid>
      </Grid>

      <Paper
        sx={{
          mt: 5,
          backgroundColor: colors.paper,
          borderRadius: 3,
          boxShadow: `4px 4px 12px ${colors.shadow}`,
          overflowX: "auto",
        }}
      >
        <Table sx={{ minWidth: 650 }}>
          <TableHead sx={{ backgroundColor: colors.selected }}>
            <TableRow>
              <TableCell sx={{ fontWeight: "700", color: colors.heading }}>
                Producto
              </TableCell>
              <TableCell sx={{ fontWeight: "700", color: colors.heading }}>
                Precio
              </TableCell>
              <TableCell sx={{ fontWeight: "700", color: colors.heading }}>
                Cantidad
              </TableCell>
              <TableCell sx={{ fontWeight: "700", color: colors.heading }}>
                Total parcial
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {productos.map((p, i) => (
              <TableRow key={i} sx={{ "&:hover": { backgroundColor: "#E0C097" } }}>
                <TableCell>{p.Producto}</TableCell>
                <TableCell>${p.Precio_unitario.toFixed(2)}</TableCell>
                <TableCell>{p.Cantidad_producto}</TableCell>
                <TableCell>${p.subtotal.toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      <Typography
        variant="h6"
        sx={{
          mt: 3,
          fontWeight: "700",
          color: colors.heading,
          textAlign: "right",
        }}
      >
        Precio total: ${Precio_total}
      </Typography>

      <Box
        sx={{
          mt: 3,
          borderRadius: 3,
          padding: 2,
          backgroundColor: colors.paper,
          boxShadow: `3px 3px 10px ${colors.shadow}`,
        }}
      >
        <Typography
          variant="h6"
          sx={{ color: colors.heading, fontWeight: "bold", mb: 1 }}
        >
          Método de pago
        </Typography>
        <ToggleButtonGroup
          value={metodo_de_pago}
          exclusive
          onChange={(event, newMetodo) => set_metodo_de_pago(newMetodo)}
          aria-label="Método de pago"
          sx={{ mb: 1 }}
        >
          <ToggleButton
            value="Efectivo"
            aria-label="Efectivo"
            sx={{
              color: metodo_de_pago === "Efectivo" ? colors.button : colors.text,
              "&.Mui-selected": {
                backgroundColor: colors.selected,
                color: colors.button,
              },
            }}
          >
            <PaymentIcon sx={{ mr: 1 }} />
            Efectivo
          </ToggleButton>
          <ToggleButton
            value="Tarjeta de credito"
            aria-label="Tarjeta de credito"
            sx={{
              color:
                metodo_de_pago === "Tarjeta de credito"
                  ? colors.button
                  : colors.text,
              "&.Mui-selected": {
                backgroundColor: colors.selected,
                color: colors.button,
              },
            }}
          >
            <CreditCardIcon sx={{ mr: 1 }} />
            Tarjeta de credito
          </ToggleButton>
          <ToggleButton
            value="QR"
            aria-label="QR"
            sx={{
              color: metodo_de_pago === "QR" ? colors.button : colors.text,
              "&.Mui-selected": {
                backgroundColor: colors.selected,
                color: colors.button,
              },
            }}
          >
            <QrCodeIcon sx={{ mr: 1 }} />
            QR
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>

      <Button
        onClick={registrarFactura}
        sx={{
          mt: 3,
          width: "100%",
          backgroundColor: colors.button,
          color: "#fff",
          fontWeight: "600",
          fontSize: "1.2rem",
          borderRadius: 3,
          "&:hover": { backgroundColor: colors.buttonHover },
        }}
      >
        Registrar Factura
      </Button>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={6000}
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setOpenSnackbar(false)}
          severity={tipoMensaje}
          sx={{ width: "100%", whiteSpace: "pre-line" }}
        >
          {mensaje}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default FacturaE;
